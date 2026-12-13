    var worldStorage = (function() {
        var database = null;
        var waiting = [];
        var opening = false;
        var failure = function(error) {
            var message = error && error.message ? error.message : String(error || "Storage is unavailable");
            return "World storage: " + message;
        };
        var open = function(callback) {
            if (database) {
                callback(null, database);
                return;
            }
            waiting.push(callback);
            if (opening) {
                return;
            }
            opening = true;
            var settled = false;
            var finish = function(error, result) {
                if (settled) {
                    return;
                }
                settled = true;
                opening = false;
                var callbacks = waiting;
                waiting = [];
                for (var i = 0; i < callbacks.length; i++) {
                    callbacks[i](error, result);
                }
            };
            try {
                if (!assetHost.indexedDB) {
                    finish("World storage is unavailable in this browser.");
                    return;
                }
                var request = assetHost.indexedDB.open("minecraft-khan-worlds", 1);
                request.onupgradeneeded = function() {
                    if (!request.result.objectStoreNames.contains("worlds")) {
                        request.result.createObjectStore("worlds", {keyPath: "id"});
                    }
                };
                request.onerror = function() {
                    finish(failure(request.error));
                };
                request.onblocked = function() {
                    finish("World storage is blocked by another open game tab.");
                };
                request.onsuccess = function() {
                    if (settled) {
                        request.result.close();
                        return;
                    }
                    database = request.result;
                    database.onversionchange = function() {
                        database.close();
                        database = null;
                    };
                    finish(null, database);
                };
            } catch (error) {
                finish(failure(error));
            }
        };
        var transact = function(mode, action, callback) {
            open(function(error, connection) {
                if (error) {
                    callback(error);
                    return;
                }
                try {
                    var transaction = connection.transaction("worlds", mode);
                    var request = action(transaction.objectStore("worlds"));
                    var result;
                    request.onsuccess = function() {
                        result = request.result;
                    };
                    transaction.oncomplete = function() {
                        callback(null, result);
                    };
                    transaction.onabort = function() {
                        callback(failure(transaction.error || request.error));
                    };
                } catch (exception) {
                    callback(failure(exception));
                }
            });
        };
        return {
            list: function(callback) {
                transact("readonly", function(store) {
                    return store.getAll();
                }, callback);
            },
            read: function(id, callback) {
                transact("readonly", function(store) {
                    return store.get(id);
                }, callback);
            },
            write: function(record, callback) {
                transact("readwrite", function(store) {
                    return store.put(record);
                }, callback);
            }
        };
    }());
