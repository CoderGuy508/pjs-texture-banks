    var Player = function(x, y) {
        LivingEntity.call(this, x, y, tileSize * 0.6, tileSize * 1.8);
        this.armorEquipment = armor;
        this.facing = 1;
        this.sprinting = false;
        this.sprintAttackLock = false;
        this.renderYaw = 0;
        this.previousRenderYaw = 0;
        this.headYaw = 0;
        this.previousHeadYaw = 0;
        this.sneaking = false;
        this.jumpCooldown = 0;
        this.jumpBoost = 0;
        this.jumpBoostTicks = 0;
        this.footParticleTick = 0;
        this.walkPhase = 0;
        this.previousWalkPhase = 0;
        this.walkAmount = 0;
        this.previousWalkAmount = 0;
        this.swingTicks = 0;
        this.previousSwingTicks = 0;
        this.offSwingTicks = 0;
        this.previousOffSwingTicks = 0;
        this.attackTicks = 1000;
        this.previousAttackTicks = 1000;
        var initialHeldStack = selectedStack();
        this.attackHeldItem = initialHeldStack ? initialHeldStack.id : null;
        this.attributes.attackDamage = itemAttackDamage(initialHeldStack);
        this.attributes.attackSpeed = this.attackSpeed(initialHeldStack);
        this.flashHealth = 20;
        this.healthFlashUntil = 0;
        this.hurtTime = -10000;
        this.food = 20;
        this.saturation = 5;
        this.exhaustion = 0;
        this.foodTimer = 0;
        this.survivalTicks = 0;
        this.xpLevel = 0;
        this.xpProgress = 0;
        this.xpPickupDelay = 0;
        this.totalExperience = 0;
        this.eating = false;
        this.eatTicks = 0;
        this.eatSlot = null;
        this.eatHand = "main";
        this.shieldHand = null;
        this.shieldStack = null;
        this.lastShieldHand = null;
        this.lastShieldStack = null;
        this.shieldPose = 0;
        this.previousShieldPose = 0;
        this.shieldUseTicks = 0;
        this.shieldDisabledTicks = 0;
        this.shieldHitTicks = 0;
    };
    Player.prototype = Object.create(LivingEntity.prototype);
    Player.prototype.constructor = Player;

    Player.prototype.addExhaustion = function(amount) {
        this.exhaustion = min(40, this.exhaustion + max(0, amount));
    };
    var armorStats = function(equipment, innateArmor) {
        equipment = equipment || armor;
        var defense = innateArmor || 0;
        var toughness = 0;
        for (var i = 0; i < equipment.length; i++) {
            var stack = equipment[i];
            if (stack && itemTypes[stack.id]) {
                defense += itemTypes[stack.id].defense || 0;
                toughness += itemTypes[stack.id].toughness || 0;
            }
        }
        return {defense: defense, toughness: toughness};
    };
    var armorDamage = function(amount, cause, equipment, innateArmor, source) {
        equipment = equipment || armor;
        var bypassArmor = cause === "fall" || cause === "drowning" || cause === "starvation" ||
            cause === "suffocation" || cause === "void" || cause === "magic";
        var bypassEnchantments = cause === "void" || cause === "starvation";
        var stats = armorStats(equipment, innateArmor);
        if (!bypassArmor && stats.defense > 0) {
            var protection = min(20, max(stats.defense / 5,
                stats.defense - amount / (2 + stats.toughness / 4)));
            var breach = source === player && cause === "player" ? enchantmentLevel(selectedStack(), "breach") : 0;
            var reduction = max(0, protection / 25 - breach * 0.15);
            var wear = max(1, floor(amount / 4));
            for (var i = 0; i < equipment.length; i++) {
                var stack = equipment[i];
                if (stack && itemTypes[stack.id] && itemTypes[stack.id].durability) {
                    var unbreaking = enchantmentLevel(stack, "unbreaking");
                    for (var j = 0; j < wear; j++) {
                        if (!unbreaking || random(1) < 0.6 || random(unbreaking + 1) < 1) {
                            stack.damage = (stack.damage || 0) + 1;
                        }
                    }
                    if (stack.damage >= itemTypes[stack.id].durability) {
                        equipment[i] = null;
                    }
                }
            }
            amount *= 1 - reduction;
        }
        if (!bypassEnchantments) {
            var enchantmentProtection = 0;
            for (var piece = 0; piece < equipment.length; piece++) {
                enchantmentProtection += enchantmentLevel(equipment[piece], "protection");
                if (cause === "fall") {
                    enchantmentProtection += 3 * enchantmentLevel(equipment[piece], "feather_falling");
                } else if (cause === "fire" || cause === "lava") {
                    enchantmentProtection += 2 * enchantmentLevel(equipment[piece], "fire_protection");
                } else if ((cause === "projectile" || cause === "player_projectile")) {
                    enchantmentProtection += 2 * enchantmentLevel(equipment[piece], "projectile_protection");
                } else if (cause === "explosion") {
                    enchantmentProtection += 2 * enchantmentLevel(equipment[piece], "blast_protection");
                }
            }
            amount *= 1 - min(20, enchantmentProtection) * 0.04;
        }
        return amount;
    };

    Player.prototype.stopShield = function() {
        this.shieldHand = null;
        this.shieldStack = null;
        this.shieldUseTicks = 0;
    };
    Player.prototype.startShield = function(hand, stack) {
        if (this.shieldDisabledTicks > 0 || !stack || stack.id !== "shield") {
            return false;
        }
        if (this.shieldStack !== stack || this.shieldHand !== hand) {
            this.shieldHand = hand;
            this.shieldStack = stack;
            this.lastShieldHand = hand;
            this.lastShieldStack = stack;
            this.shieldUseTicks = 0;
            this.swingTicks = 0;
            this.previousSwingTicks = 0;
            this.offSwingTicks = 0;
            this.previousOffSwingTicks = 0;
            mining.held = false;
            resetMining();
        }
        return true;
    };
    Player.prototype.updateShield = function() {
        if (this.shieldDisabledTicks > 0) {
            this.shieldDisabledTicks--;
        }
        if (this.shieldHitTicks > 0) {
            this.shieldHitTicks--;
        }
        this.previousShieldPose = this.shieldPose;
        if (this.shieldHand && (!rightUseHeld || inventoryOpen ||
                stackForHand(this.shieldHand) !== this.shieldStack || this.shieldDisabledTicks > 0)) {
            this.stopShield();
        }
        if (this.shieldHand) {
            this.shieldUseTicks++;
        }
        var target = this.shieldHand ? 1 : 0;
        this.shieldPose += (target - this.shieldPose) * 0.8;
        if (abs(this.shieldPose - target) < 0.005) {
            this.shieldPose = target;
        }
    };
    Player.prototype.tryShieldBlock = function(amount, cause, source) {
        if (!this.shieldHand || this.shieldUseTicks < 5 || this.shieldDisabledTicks > 0 ||
                !source || typeof source.x !== "number" ||
                (cause !== "mob" && cause !== "projectile" && cause !== "player_projectile" && cause !== "explosion")) {
            return false;
        }
        var sourceX = source.x + (source.w || 0) / 2;
        var playerX = this.x + this.w / 2;
        if ((sourceX - playerX) * this.facing <= 0) {
            return false;
        }
        var stack = this.shieldStack;
        var hand = this.shieldHand;
        if (!stack || stackForHand(hand) !== stack) {
            this.stopShield();
            return false;
        }
        this.shieldHitTicks = 5;
        if (amount >= 3) {
            wearTool(stack, hand, 1 + floor(amount));
            if (stackForHand(hand) !== stack) {
                this.stopShield();
            }
        }
        var weapon = source.weapon || source.heldItem;
        var weaponType = weapon && itemTypes[weapon.id];
        if (source.isAxe || weaponType && weaponType.tool === "axe") {
            this.shieldDisabledTicks = 100;
            this.stopShield();
            rightUseHeld = false;
        }
        return true;
    };

    Player.prototype.damage = function(amount, cause, source) {
        if (this.statusEffects.fire_resistance && (cause === "fire" || cause === "lava")) {
            return false;
        }
        if (amount <= 0 || this.health <= 0) {
            return false;
        }
        if (this.tryShieldBlock(amount, cause, source)) {
            return false;
        }
        amount = this.acceptDamage(amount);
        if (!amount) {
            return false;
        }
        if (sleepState) {
            wakePlayer();
        }
        this.flashHealth = this.applyDamage(amount, cause, source);
        this.healthFlashUntil = this.hurtTime + 1000;
        if (this.health === 0) {
            this.eating = false;
            this.eatTicks = 0;
            this.deathCause = cause || "generic";
            this.deathScore = this.totalExperience;
            dropExperience(this.x + this.w / 2, this.y + this.h / 2, min(this.xpLevel * 7, 100));
            this.deathTime = millis();
            rightUseHeld = false;
            rightUseTicks = 0;
            mining.held = false;
            resetMining();
            var groups = [hotbar, inventory, armor, offhand, crafting];
            if (openAnvil) {
                groups.push(openAnvil.slots);
                openAnvil = null;
            }
            if (openEnchanting) {
                groups.push(openEnchanting.slots);
                openEnchanting = null;
            }
            for (var group = 0; group < groups.length; group++) {
                for (var i = 0; i < groups[group].length; i++) {
                    var stack = groups[group][i];
                    if (stack) {
                        dropItem(stack.id, stack.count, this.x + this.w / 2, this.y + this.h / 2, random(-0.1, 0.1) * tileSize, -0.15 * tileSize, 40, stack.damage, stack.enchantments, stack.repairCost, stack.customName);
                        groups[group][i] = null;
                    }
                }
            }
            if (cursorStack) {
                dropItem(cursorStack.id, cursorStack.count, this.x + this.w / 2, this.y + this.h / 2, random(-0.1, 0.1) * tileSize, -0.15 * tileSize, 40, cursorStack.damage, cursorStack.enchantments, cursorStack.repairCost, cursorStack.customName);
                cursorStack = null;
            }
            craftingSize = 2;
            keys = {};
            inventoryOpen = false;
            openFurnace = null;
            openChest = null;
        }
        return true;
    };
    Player.prototype.onHealed = function(previousHealth) {
        this.flashHealth = previousHealth;
        this.healthFlashUntil = millis() + 500;
    };
    Player.prototype.getEquipment = function(slot) {
        if (slot === "mainhand") {
            return selectedStack();
        }
        if (slot === "offhand") {
            return offhand[0];
        }
        return LivingEntity.prototype.getEquipment.call(this, slot);
    };
    Player.prototype.eat = function(food, modifier) {
        this.food = min(20, this.food + food);
        this.saturation = min(this.food, this.saturation + food * modifier * 2);
    };
    Player.prototype.experienceToNextLevel = function() {
        if (this.xpLevel <= 15) {
            return 2 * this.xpLevel + 7;
        }
        if (this.xpLevel <= 30) {
            return 5 * this.xpLevel - 38;
        }
        return 9 * this.xpLevel - 158;
    };
    Player.prototype.addExperience = function(amount) {
        amount = max(0, floor(amount));
        this.totalExperience += amount;
        this.xpProgress += amount;
        while (this.xpProgress >= this.experienceToNextLevel()) {
            this.xpProgress -= this.experienceToNextLevel();
            this.xpLevel++;
        }
    };
    Player.prototype.updateSurvival = function() {
        this.survivalTicks++;
        if (this.exhaustion > 4) {
            this.exhaustion -= 4;
            if (this.saturation > 0) {
                this.saturation = max(0, this.saturation - 1);
            } else {
                this.food = max(0, this.food - 1);
            }
        }
        if (this.health < this.maxHealth && this.food === 20 && this.saturation > 0) {
            this.foodTimer++;
            if (this.foodTimer >= 10) {
                var amount = min(this.saturation, 6);
                this.heal(amount / 6);
                this.addExhaustion(amount);
                this.foodTimer = 0;
            }
        } else if (this.health < this.maxHealth && this.food >= 18) {
            this.foodTimer++;
            if (this.foodTimer >= 80) {
                this.heal(1);
                this.addExhaustion(6);
                this.foodTimer = 0;
            }
        } else if (this.food === 0) {
            this.foodTimer++;
            if (this.foodTimer >= 80) {
                if (this.health > 1) {
                    this.damage(min(1, this.health - 1), "starvation");
                }
                this.foodTimer = 0;
            }
        } else {
            this.foodTimer = 0;
        }
        if (this.eating) {
            var stack = stackForHand(this.eatHand);
            var food = stack && itemTypes[stack.id];
            if (!rightUseHeld || stack !== this.eatSlot || !food || !food.eatDuration || this.food >= 20 && !food.alwaysEdible || inventoryOpen) {
                this.eating = false;
                this.eatTicks = 0;
            } else {
                this.eatTicks++;
                if (this.eatTicks >= food.eatDuration) {
                    spawnFoodParticles(this, food, 16);
                    this.eat(food.food, food.saturation);
                    if (stack.id === "golden_apple" || stack.id === "enchanted_golden_apple") {
                        var enchantedApple = stack.id === "enchanted_golden_apple";
                        this.addStatusEffect("absorption", 2400, enchantedApple ? 3 : 0);
                        this.addStatusEffect("regeneration", enchantedApple ? 400 : 100, 1);
                        if (enchantedApple) {
                            this.addStatusEffect("resistance", 6000, 0);
                            this.addStatusEffect("fire_resistance", 6000, 0);
                        }
                    }
                    if (food.statusEffect && random(1) < food.effectChance) {
                        this.addStatusEffect(food.statusEffect, food.effectDuration, 0);
                    }
                    stack.count--;
                    if (stack.count <= 0) {
                        if (this.eatHand === "off") {
                            offhand[0] = null;
                        } else {
                            hotbar[selectedSlot] = null;
                        }
                    }
                    this.eating = false;
                    this.eatTicks = 0;
                } else if (this.eatTicks > food.eatDuration * 0.21875 && this.eatTicks % 4 === 0) {
                    spawnFoodParticles(this, food, 5);
                }
            }
        }
    };

    var areaIsClear = function(x, y, w, h, ignoreNaturalTrees) {
        var boxes = getCollisionBoxes(x, y, x + w, y + h, ignoreNaturalTrees);
        for (var i = 0; i < boxes.length; i++) {
            if (overlaps(x, y, x + w, y + h, boxes[i])) {
                return false;
            }
        }
        return true;
    };

    Player.prototype.syncAttackHeldItem = function() {
        var stack = selectedStack();
        var item = stack ? stack.id : null;
        this.attributes.attackDamage = itemAttackDamage(stack);
        this.attributes.attackSpeed = this.attackSpeed(stack);
        if (item !== this.attackHeldItem) {
            this.attackHeldItem = item;
            this.attackTicks = 0;
            this.previousAttackTicks = 0;
        }
    };

    Player.prototype.attackSpeed = function(stack) {
        if (stack === undefined) {
            return this.attributes.attackSpeed;
        }
        var item = stack && itemTypes[stack.id];
        if (!item || !item.tool) {
            return 4;
        }
        if (item.tool === "mace") {
            return 0.6;
        }
        if (item.tool === "sword") {
            return 1.6;
        }
        if (item.tool === "pickaxe") {
            return 1.2;
        }
        if (item.tool === "shovel") {
            return 1;
        }
        if (item.tool === "axe") {
            if (stack.id.indexOf("wooden_") === 0 || stack.id.indexOf("stone_") === 0 || stack.id.indexOf("copper_") === 0) {
                return 0.8;
            }
            return stack.id.indexOf("iron_") === 0 ? 0.9 : 1;
        }
        if (item.tool === "hoe") {
            if (stack.id.indexOf("stone_") === 0 || stack.id.indexOf("copper_") === 0) {
                return 2;
            }
            if (stack.id.indexOf("iron_") === 0) {
                return 3;
            }
            if (stack.id.indexOf("diamond_") === 0 || stack.id.indexOf("netherite_") === 0) {
                return 4;
            }
            return 1;
        }
        return 4;
    };

    Player.prototype.update = function() {
        if (sleepState) {
            this.vx = 0;
            this.vy = 0;
            return;
        }
        this.updateShield();
        this.previousAttackTicks = this.attackTicks;
        this.attackTicks = min(1000, this.attackTicks + 1);
        this.previousWalkPhase = this.walkPhase;
        this.previousWalkAmount = this.walkAmount;
        this.previousSwingTicks = this.swingTicks;
        this.previousOffSwingTicks = this.offSwingTicks;
        if (this.offSwingTicks > 0) {
            this.offSwingTicks--;
        }
        var left = keys[65] || keys[LEFT];
        var right = keys[68] || keys[RIGHT];
        var jump = keys[87] || keys[UP] || keys[32];
        var sneakKey = keys[83];
        var direction = (right ? 1 : 0) - (left ? 1 : 0);
        var feet = this.y + this.h;
        var standingHeight = tileSize * 1.8;
        var crouchingHeight = tileSize * 1.5;
        var currentTop = feet - this.h;
        var standingTop = feet - standingHeight;
        var canStand = currentTop <= standingTop ||
            areaIsClear(this.x, standingTop, this.w, currentTop - standingTop, true);
        this.sneaking = sneakKey || !canStand;
        this.h = this.sneaking ? crouchingHeight : standingHeight;
        this.y = feet - this.h;

        var current = entityWaterCurrent(this, true);
        var inLava = !!lavaContact(this);
        if (inLava && !current) {
            current = {x: 0, y: 0};
        }
        var swimming = current !== null;
        var submerged = eyesInWater(this);
        var mouseWorldX = mouseX / camera.zoom + camera.x;
        var centerX = this.x + this.w / 2;
        if (mouseWorldX < centerX) {
            this.facing = -1;
        } else if (mouseWorldX > centerX) {
            this.facing = 1;
        }
        this.previousRenderYaw = this.renderYaw;
        this.previousHeadYaw = this.headYaw;
        var cursorOffset = (mouseWorldX - centerX) * camera.zoom;
        var aimYaw = constrain(atan2(cursorOffset, 34), -69, 69);
        this.renderYaw += (aimYaw - this.renderYaw) * 0.40;
        this.headYaw += (aimYaw - this.headYaw) * 0.52;

        var moveAlignment = direction * sin(aimYaw) / sin(69);
        if (!keys[SHIFT] || direction === 0) {
            this.sprintAttackLock = false;
        }
        var sprinting = !this.sprintAttackLock && !this.eating && !this.shieldHand && !this.bowStack && !swimming && !!keys[SHIFT] && direction !== 0 &&
            moveAlignment > 0 && !this.sneaking && this.food > 6;
        this.sprinting = sprinting;
        var fastSwimming = !this.eating && !this.shieldHand && !this.bowStack && submerged && !!keys[SHIFT] && direction !== 0 &&
            moveAlignment > 0 && !sneakKey && this.food > 6;
        var grounded = this.onGround;
        var acceleration = inLava ? 0.01 : swimming ? 0.020 : grounded ? 0.098 : 0.0196;
        if (sprinting || fastSwimming) {
            acceleration *= 1 + 0.3 * moveAlignment;
        }
        if (this.sneaking) {
            acceleration *= 0.3;
        }
        if (this.eating || this.shieldHand || this.bowStack) {
            acceleration *= 0.2;
            this.jumpBoostTicks = 0;
        }

        if (this.jumpCooldown > 0) {
            this.jumpCooldown--;
        }
        if (jump && grounded && !swimming && this.jumpCooldown === 0) {
            this.vy = -0.42 * tileSize;
            this.addExhaustion(sprinting ? 0.2 : 0.05);
            this.jumpCooldown = 10;
            acceleration *= 0.2;
            if (sprinting) {
                this.jumpBoost = direction * 0.05 * moveAlignment * tileSize;
                this.jumpBoostTicks = 4;
            }
        }
        if (!jump) {
            this.jumpCooldown = 0;
        }

        this.vx += direction * acceleration * tileSize;
        if (this.jumpBoostTicks > 0) {
            this.vx += this.jumpBoost;
            this.jumpBoostTicks--;
        }
        if (swimming) {
            this.vx += current.x;
            this.vy += current.y + (jump ? -0.04 : sneakKey ? 0.04 : 0) * tileSize;
        }
        if (sneakKey && grounded && !swimming && this.vy >= 0) {
            var step = tileSize * 0.05;
            while (this.vx !== 0 && areaIsClear(this.x + this.vx, this.y + tileSize * 0.6, this.w, this.h, true)) {
                if (abs(this.vx) <= step) {
                    this.vx = 0;
                } else if (this.vx > 0) {
                    this.vx -= step;
                } else {
                    this.vx += step;
                }
            }
        }

        if (this.swingTicks > 0) {
            this.swingTicks--;
        }
        if (mining.held && this.swingTicks === 0 && targetedBlock()) {
            if (this.previousSwingTicks > 0) {
                this.swingTicks = swingDuration;
            } else {
                this.previousSwingTicks = swingDuration;
                this.swingTicks = swingDuration - 1;
            }
        }
        var beforeX = this.x;
        var beforeY = this.y;
        var climbing = entityOnLadder(this);
        if (climbing && !swimming) {
            if (jump) {
                this.vy = -0.2 * tileSize;
            } else if (sneakKey && this.vy > 0) {
                this.vy = 0;
            }
            this.fallDistance = 0;
        }
        this.move(swimming ? 0 : tileSize / 2);
        var walkDistance = abs(this.x - beforeX) / tileSize;
        this.walkPhase += walkDistance * 160;
        this.walkAmount += (min(1, walkDistance * 7) - this.walkAmount) * 0.4;
        if (sprinting || swimming) {
            var swimDistance = swimming ? sqrt(pow(this.x - beforeX, 2) + pow(this.y - beforeY, 2)) / tileSize : 0;
            this.addExhaustion(swimming ? swimDistance * 0.01 : abs(this.x - beforeX) / tileSize * 0.1);
        }
        this.updateFall(beforeY, grounded, climbing || entityOnLadder(this) || swimming ||
            this.y > beforeY && entityWaterCurrent(this, true) !== null);
        if (this.onGround && sprinting && abs(this.vx) > 0.03 * tileSize) {
            this.footParticleTick++;
            if (this.footParticleTick % 2 === 0) {
                spawnFootParticle(this, true);
            }
        } else {
            this.footParticleTick = 0;
        }
        if (swimming) {
            this.vx *= inLava ? 0.5 : fastSwimming ? 0.9 : 0.8;
            this.vy = this.vy * (inLava ? 0.5 : 0.8) + 0.005 * tileSize;
            if (jump && direction && this.x === beforeX &&
                    areaIsClear(this.x + direction * 0.1 * tileSize, this.y - 0.6 * tileSize, this.w, this.h, true)) {
                this.vy = -0.3 * tileSize;
            }
        } else {
            this.vx *= grounded ? 0.546 : 0.91;
            this.vy = (this.vy + 0.08 * tileSize) * 0.98;
        }
        if (abs(this.vx) < 0.003 * tileSize) {
            this.vx = 0;
        }
        if (abs(this.vy) < 0.003 * tileSize) {
            this.vy = 0;
        }
    };

    var rearShadeCache = [];
    var rearShadedImage = function(source) {
        if (!source || !source.width || !source.height) {
            return source;
        }
        for (var i = 0; i < rearShadeCache.length; i++) {
            if (rearShadeCache[i].source === source) {
                return rearShadeCache[i].image;
            }
        }
        var graphic = createGraphics(source.width, source.height, P2D);
        graphic.noSmooth();
        graphic.background(0, 0, 0, 0);
        graphic.tint(205, 205, 205, 255);
        graphic.image(source, 0, 0, source.width, source.height);
        var result = graphic.get();
        if (rearShadeCache.length >= 128) {
            rearShadeCache.shift();
        }
        rearShadeCache.push({
            source: source,
            image: result
        });
        return result;
    };

    var playerHurtCanvasSupported = true;
    var playerHurtWarmFrame = -1;
    var playerHurtTexture = function(source) {
        if (!playerHurtCanvasSupported || !source || !source.width || !source.height) {
            return source;
        }
        if (source.playerHurtImage) {
            return source.playerHurtImage;
        }
        var graphic = createGraphics(source.width, source.height, P2D);
        graphic.noSmooth();
        graphic.background(0, 0, 0, 0);
        var context = graphic.externals && graphic.externals.context;
        if (!context || typeof context.fillRect !== "function") {
            playerHurtCanvasSupported = false;
            return source;
        }
        graphic.image(source, 0, 0, source.width, source.height);
        context.save();
        context.globalCompositeOperation = "source-atop";
        context.fillStyle = "rgba(255, 0, 0, 0.45)";
        context.fillRect(0, 0, source.width, source.height);
        context.restore();
        source.playerHurtImage = graphic.get();
        return source.playerHurtImage;
    };

    var swingPoses = [
        [0,        0,  0,  0],
        [0.07,   -11, -5, -2],
        [0.22,    78, 45,  4],
        [0.34,    81, 18,  4],
        [0.49,    50,  3,  1],
        [0.66,    15, -2, -1],
        [1,        0,  0,  0]
    ];

    var swingSlope = function(a, b) {
        return a * b > 0 ? 2 * a * b / (a + b) : 0;
    };

    var interpolateSwing = function(previous, current, alpha) {
        var endingTicks = current > previous ? 0 : current;
        return previous + (endingTicks - previous) * alpha;
    };

    var sampleSwing = function(ticks) {
        var phase = 1 - constrain(ticks / swingDuration, 0, 1);
        var i = 1;
        while (phase > swingPoses[i][0]) {
            i++;
        }
        var from = swingPoses[i - 1];
        var to = swingPoses[i];
        var before = swingPoses[i - 2];
        var after = swingPoses[i + 1];
        var duration = to[0] - from[0];
        var t = (phase - from[0]) / duration;
        var t2 = t * t;
        var t3 = t2 * t;
        var pose = [];
        for (var channel = 1; channel < from.length; channel++) {
            var speed = (to[channel] - from[channel]) / duration;
            var startSpeed = before ? swingSlope((from[channel] - before[channel]) / (from[0] - before[0]), speed) : 0;
            var endSpeed = after ? swingSlope(speed, (after[channel] - to[channel]) / (after[0] - to[0])) : 0;
            pose.push((2 * t3 - 3 * t2 + 1) * from[channel] + (t3 - 2 * t2 + t) * startSpeed * duration +
                (-2 * t3 + 3 * t2) * to[channel] + (t3 - t2) * endSpeed * duration);
        }
        return pose;
    };

    var playerAxes = function(yaw, pitch, lean) {
        var cy = cos(yaw), sy = sin(yaw);
        var cp = cos(pitch), sp = sin(pitch);
        var cl = cos(lean), sl = sin(lean);
        return [
            [cy * cl, cy * sl, -sy],
            [sy * sp * cl - cp * sl, sy * sp * sl + cp * cl, cy * sp],
            [sy * cp * cl + sp * sl, sy * cp * sl - sp * cl, cy * cp]
        ];
    };

    var playerPoint = function(origin, axes, x, y, z) {
        return [
            origin[0] + axes[0][0] * x + axes[1][0] * y + axes[2][0] * z,
            origin[1] + axes[0][1] * x + axes[1][1] * y + axes[2][1] * z,
            origin[2] + axes[0][2] * x + axes[1][2] * y + axes[2][2] * z
        ];
    };

    var drawSkinFace = function(texture, origin, across, down, w, h, zoom) {
        var a = across[0] * zoom, b = across[1] * zoom;
        var c = down[0] * zoom, d = down[1] * zoom;
        var determinant = a * d - b * c;
        if (!texture || abs(determinant) < 0.002) {
            return;
        }
        pushMatrix();
        translate(origin[0], origin[1]);
        var angle = atan2(2 * (a * c + b * d), a * a + b * b - c * c - d * d) / 2;
        var ax = a * cos(angle) + c * sin(angle);
        var ay = b * cos(angle) + d * sin(angle);
        var length = sqrt(ax * ax + ay * ay);
        rotate(atan2(ay, ax));
        scale(length, determinant / length);
        rotate(-angle);
        image(texture, 0, 0, w, h);
        popMatrix();
    };

    var playerBoxFaces = [
        ["Right",  0, -1, 2, 1,  1, 1],
        ["Front",  2,  1, 0, 1,  1, 1],
        ["Left",   0,  1, 2, 1, -1, 1],
        ["Back",   2, -1, 0, 1, -1, 1],
        ["Top",    1, -1, 0, 2,  1, 1],
        ["Bottom", 1,  1, 0, 2,  1, 1]
    ];

    var armorFaceImages = {};
    var armorFaceTexture = function(stack, partName, faceName) {
        var type = stack && itemTypes[stack.id];
        if (!type || !type.armorMaterial) {
            return null;
        }
        var material = armorMaterials[type.armorMaterial];
        var leggings = type.armorSlot === "legs";
        var part = partName === "head" ? "head" : (partName === "body" ? "body" :
            (partName.indexOf("Arm") >= 0 ? "arm" : "leg"));
        var key = type.armorMaterial + ":" + (leggings ? 1 : 0) + ":" + partName + ":" + faceName;
        if (armorFaceImages[key]) {
            return armorFaceImages[key];
        }
        var sheet = textureDefinitions["armor_" + material.texture + "_" + (leggings ? "humanoid_leggings" : "humanoid")];
        if (!sheet) {
            return null;
        }
        var box = part === "head" ? [0, 0, 8, 8, 8] : part === "body" ? [16, 16, 8, 4, 12] :
            part === "arm" ? [40, 16, 4, 4, 12] : [0, 16, 4, 4, 12];
        var u = box[0], v = box[1], w = box[2], d = box[3], h = box[4];
        var face = faceName === "Right" ? [u, v + d, d, h] :
            faceName === "Front" ? [u + d, v + d, w, h] :
            faceName === "Left" ? [u + d + w, v + d, d, h] :
            faceName === "Back" ? [u + 2 * d + w, v + d, w, h] :
            faceName === "Top" ? [u + d, v, w, d] : [u + d + w, v, w, d];
        var graphic = createGraphics(face[2] * playerFaceResolution, face[3] * playerFaceResolution, P2D);
        graphic.noSmooth();
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        var flip = partName.indexOf("left") === 0;
        for (var y = 0; y < face[3]; y++) {
            for (var x = 0; x < face[2]; x++) {
                var pixel = texturePixel(sheet, face[0] + (flip ? face[2] - 1 - x : x), face[1] + y);
                if (pixel && pixel[3] > 0) {
                    graphic.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                    graphic.rect(x * playerFaceResolution, y * playerFaceResolution,
                        playerFaceResolution, playerFaceResolution);
                }
            }
        }
        armorFaceImages[key] = graphic.get();
        return armorFaceImages[key];
    };
    var armorForPart = function(partName, layer, equipment) {
        equipment = equipment || armor;
        if (partName === "head") {
            return layer === 3 ? equipment[0] : null;
        }
        if (partName === "body") {
            return layer === 2 ? equipment[2] : equipment[1];
        }
        if (partName.indexOf("Arm") >= 0) {
            return layer === 3 ? equipment[1] : null;
        }
        return layer === 2 ? equipment[2] : equipment[3];
    };

    var drawPlayerBox = function(part, mobFaces, hurt, equipment, renderer) {
        renderer = renderer || worldRenderer;
        var axes = part.axes;
        var scaleDepth = part.zoom;
        for (var layer = 0; layer < 4; layer++) {
            if (part.singleLayer && layer > 0) {
                continue;
            }
            var armorStack = layer >= 2 && (!mobFaces || equipment) ? armorForPart(part.base, layer, equipment) : null;
            if (layer >= 2 && !armorStack) {
                continue;
            }
            var expansion = layer === 0 ? 0 : layer === 1 ? part.shell : (layer === 2 ? 0.35 : 0.55);
            var bounds = [part.w / 2 + expansion, part.h / 2 + expansion, part.d / 2 + expansion];
            for (var i = 0; i < playerBoxFaces.length; i++) {
                var face = playerBoxFaces[i];
                var normal = axes[face[1]][2] * face[2];
                if (normal <= 0.003) {
                    continue;
                }
                var across = axes[face[3]];
                var down = axes[face[4]];
                var corner = [0, 0, 0];
                corner[face[1]] = bounds[face[1]] * face[2];
                corner[face[3]] = -bounds[face[3]] * face[5];
                corner[face[4]] = -bounds[face[4]] * face[6];
                var origin = playerPoint(part.center, axes, corner[0] * scaleDepth, corner[1] * scaleDepth, corner[2] * scaleDepth);
                var texture = layer >= 2 ? armorFaceTexture(armorStack, part.base, face[0]) :
                    (mobFaces || skinAssets.images)[(layer ? part.overlay : part.base) + face[0]];
                var shadedFace = !mobFaces && (i === 0 || i === 2 || i === 3 || i === 5);
                if (shadedFace && !renderer.actor) {
                    texture = rearShadedImage(texture);
                }
                if (!hurt && !mobFaces && texture && !texture.playerHurtImage && playerHurtWarmFrame !== frameCount) {
                    playerHurtWarmFrame = frameCount;
                    playerHurtTexture(texture);
                }
                if (hurt) {
                    texture = playerHurtTexture(texture);
                } else if (layer >= 2) {
                    texture = enchantedTexture(texture, armorStack);
                }
                if (renderer.actor) {
                    renderer.actorQuad(texture, origin,
                        [across[0] * face[5], across[1] * face[5], across[2] * face[5]], down,
                        bounds[face[3]] * 2, bounds[face[4]] * 2, scaleDepth, shadedFace ? 205 : 255);
                } else {
                    drawSkinFace(texture, origin, [across[0] * face[5], across[1] * face[5]], down,
                        bounds[face[3]] * 2, bounds[face[4]] * 2, scaleDepth);
                }
            }
        }
    };

    var playerBox = function(base, overlay, pivot, axes, w, h, d, shell, offset, zoom) {
        return {
            base: base,
            overlay: overlay,
            center: playerPoint(pivot, axes, 0, offset * zoom, 0),
            axes: axes,
            w: w,
            h: h,
            d: d,
            shell: shell,
            zoom: zoom
        };
    };

    var itemTexture = function(type) {
        var block = type.block !== undefined ? blockTypes[type.block] : null;
        var foliage = block && block.leaves && block.leaves.foliage;
        if (foliage) {
            var color = foliage === true ? biomeTypes.plains.foliageColor : foliage;
            return tintedTexture(type.texture, color);
        }
        if (!textures[type.texture]) {
            requestTexture(type.texture);
        }
        return textures[type.texture];
    };

    var drawHeldModel = function(part, model, renderer) {
        var pose = part.itemPose || 0;
        var turn = ((model.idleTurn || 0) * (1 - pose) + (model.activeTurn || 0) * pose) * (part.side || 1);
        var pitch = (model.idlePitch || 0) * (1 - pose) + (model.activePitch || 0) * pose;
        var roll = (model.idleRoll || 0) * (1 - pose) + (model.activeRoll || 0) * pose;
        var cy = cos(turn);
        var sy = sin(turn);
        var cp = cos(pitch);
        var sp = sin(pitch);
        var cr = cos(roll);
        var sr = sin(roll);
        var source = part.axes;
        var axes = [[], [], []];
        for (var i = 0; i < 3; i++) {
            var rotatedX = source[0][i] * cy - source[2][i] * sy;
            var rotatedZ = source[0][i] * sy + source[2][i] * cy;
            var rotatedY = source[1][i] * cp + rotatedZ * sp;
            axes[0][i] = rotatedX * cr + rotatedY * sr;
            axes[1][i] = rotatedY * cr - rotatedX * sr;
            axes[2][i] = rotatedZ * cp - source[1][i] * sp;
        }
        var restOffset = model.restOffset || [0, 0, 0];
        var blockOffset = model.blockOffset || restOffset;
        var anchor = playerPoint(part.grip, source,
            (restOffset[0] + (blockOffset[0] - restOffset[0]) * pose) * part.zoom,
            (restOffset[1] + (blockOffset[1] - restOffset[1]) * pose) * part.zoom,
            (restOffset[2] + (blockOffset[2] - restOffset[2]) * pose) * part.zoom);
        var pieces = [];
        for (var pieceIndex = 0; pieceIndex < model.pieces.length; pieceIndex++) {
            var piece = model.pieces[pieceIndex];
            var center = playerPoint(anchor, axes, piece.offset[0] * part.zoom,
                piece.offset[1] * part.zoom, piece.offset[2] * part.zoom);
            pieces.push({base: piece.name, center: center, axes: axes, w: piece.size[0], h: piece.size[1],
                d: piece.size[2], shell: 0, zoom: part.zoom, singleLayer: true});
        }
        pieces.sort(function(a, b) {
            return a.center[2] - b.center[2];
        });
        for (var pieceIndex = 0; pieceIndex < pieces.length; pieceIndex++) {
            drawPlayerBox(pieces[pieceIndex], model.faces, false, null, renderer);
        }
    };

    var drawHeldItem = function(part, renderer) {
        renderer = renderer || worldRenderer;
        var stack = part.stack;
        var type = stack && itemTypes[stack.id];
        if (!type) {
            return;
        }
        if (type.heldModel) {
            drawHeldModel(part, type.heldModel, renderer);
            return;
        }
        var texture = enchantedTexture(itemTexture(type), stack);
        var modelType = type;
        if (stack.id === "bow" && (player.bowStack === stack || part.bowDraw > 0)) {
            var bowProgress = player.bowStack === stack ? player.bowTicks / 20 : part.bowDraw;
            var bowFrame = bowProgress >= 0.9 ? 2 : bowProgress >= 0.65 ? 1 : 0;
            var bowTexture = "bow_pulling_" + bowFrame;
            modelType = {texture: bowTexture};
            texture = textures[bowTexture];
            if (!texture) {
                requestTexture(bowTexture);
            }
        }
        if (!texture) {
            requestTexture(type.texture);
            return;
        }
        var axes = part.axes;
        var armDown = axes[1];
        var armForward = axes[2];
        var across;
        var down;
        var anchorX;
        var anchorY;
        var size;

        if (type.tool || stack.id === "stick" || stack.id === "torch" || stack.id === "bow") {
            var angle = 82;
            var alongY = -cos(angle);
            var alongZ = sin(angle);
            var edgeY = -sin(angle);
            var edgeZ = -cos(angle);
            size = stack.id === "bow" ? 14.4 : 13 * (type.modelScale || 1);
            if (stack.id === "torch") {
                across = [edgeY * armDown[0] + edgeZ * armForward[0], edgeY * armDown[1] + edgeZ * armForward[1], edgeY * armDown[2] + edgeZ * armForward[2]];
                down = [-alongY * armDown[0] - alongZ * armForward[0], -alongY * armDown[1] - alongZ * armForward[1], -alongY * armDown[2] - alongZ * armForward[2]];
                anchorX = size / 2;
                anchorY = size * 15 / 16;
            } else {
                var diagonal = sqrt(0.5);
                across = [
                    diagonal * ((alongY + edgeY) * armDown[0] + (alongZ + edgeZ) * armForward[0]),
                    diagonal * ((alongY + edgeY) * armDown[1] + (alongZ + edgeZ) * armForward[1]),
                    diagonal * ((alongY + edgeY) * armDown[2] + (alongZ + edgeZ) * armForward[2])
                ];
                down = [
                    diagonal * ((edgeY - alongY) * armDown[0] + (edgeZ - alongZ) * armForward[0]),
                    diagonal * ((edgeY - alongY) * armDown[1] + (edgeZ - alongZ) * armForward[1]),
                    diagonal * ((edgeY - alongY) * armDown[2] + (edgeZ - alongZ) * armForward[2])
                ];
                anchorX = size * (stack.id === "bow" ? 0.5 : 3 / 16);
                anchorY = size * (stack.id === "bow" ? 0.5 : 13 / 16);
            }
        } else {
            across = armForward;
            down = armDown;
            var heldBlock = type.block !== undefined && blockTypes[type.block] &&
                blockTypes[type.block].solid && !blockTypes[type.block].plant && !blockTypes[type.block].depthModel;
            size = heldBlock ? 9 / 1.4 : 9;
            anchorX = size * (heldBlock ? 0.1 : 0.35);
            anchorY = size * (heldBlock ? 0.25 : 0.44);
        }

        if (part.eatBlend) {
            across = [across[0] + (1 - across[0]) * part.eatBlend, across[1] * (1 - part.eatBlend), (across[2] || 0) * (1 - part.eatBlend)];
            down = [down[0] * (1 - part.eatBlend), down[1] + (1 - down[1]) * part.eatBlend, (down[2] || 0) * (1 - part.eatBlend)];
        }
        var grip = stack.id === "bow" ? part.grip : playerPoint(part.grip, axes, 0, 0.6 * part.zoom, -0.8 * part.zoom);
        var origin = [
            grip[0] - (anchorX * across[0] + anchorY * down[0]) * part.zoom,
            grip[1] - (anchorX * across[1] + anchorY * down[1]) * part.zoom,
            grip[2] - (anchorX * (across[2] || 0) + anchorY * (down[2] || 0)) * part.zoom
        ];
        if (renderer.actor) {
            renderer.heldItemModel(modelType, texture, origin, across, down, size, part.zoom);
        } else {
            drawSkinFace(texture, origin, across, down, size, size, part.zoom);
        }
    };

    Player.prototype.render = function(x, y, renderHeight, alpha, preview, renderer) {
        renderer = renderer || worldRenderer;
        if (!skinAssets.ready) {
            return;
        }
        alpha = alpha === undefined ? 1 : alpha;
        var unit = tileSize * 1.8 / 32;
        var yaw = preview ? preview.bodyYaw : this.previousRenderYaw + (this.renderYaw - this.previousRenderYaw) * alpha;
        var turn = yaw / 69;
        var swing = sampleSwing(preview ? 0 : interpolateSwing(this.previousSwingTicks, this.swingTicks, alpha));
        var offSwing = sampleSwing(preview ? 0 : interpolateSwing(this.previousOffSwingTicks, this.offSwingTicks, alpha));
        var walkPhase = this.previousWalkPhase + (this.walkPhase - this.previousWalkPhase) * alpha;
        var walkAmount = this.previousWalkAmount + (this.walkAmount - this.previousWalkAmount) * alpha;
        var walk = preview ? 0 : sin(walkPhase) * walkAmount * 38;
        var crouch = constrain((tileSize * 1.8 - renderHeight) / (tileSize * 0.3), 0, 1);
        var bodyDrive = swing[2] + offSwing[2] * 0.55;
        var bodyYaw = yaw - turn * bodyDrive;
        var bodyLean = turn * 9 * crouch;
        var hip = [0, -12 + crouch * 2.6, 0];
        var torso = playerAxes(bodyYaw, 0, bodyLean);
        var neck = playerPoint(hip, torso, 0, -12, 0);
        var headYaw = preview ? preview.headYaw : this.previousHeadYaw + (this.headYaw - this.previousHeadYaw) * alpha;
        headYaw = constrain(headYaw, bodyYaw - 55, bodyYaw + 55);
        var look;
        if (preview) {
            look = preview.headPitch;
        } else {
            var aimX = mouseX / camera.zoom - (x + this.w / 2 + neck[0] * unit);
            var aimY = mouseY / camera.zoom - (y + renderHeight + (neck[1] - 4) * unit);
            look = constrain(atan2(aimY, abs(aimX) + 2), -58, 58);
        }
        var head = playerAxes(headYaw, -look, turn * crouch * 2);
        var legs = playerAxes(yaw, 0, 0);
        var armWidth = skinAssets.definition.model === "slim" ? 3 : 4;
        var parts = [
            playerBox("body", "jacket", hip, torso, 8, 12, 4, 0.22, -6, 1),
            playerBox("head", "hat", neck, head, 8, 8, 8, 0.42, -4, 1)
        ];

        for (var side = -1; side <= 1; side += 2) {
            var name = side < 0 ? "right" : "left";
            var stride = side * walk;
            var leg = playerAxes(yaw, stride, 0);
            var legPivot = playerPoint([0, -12, 0], legs, side * 2, 0, 0);
            parts.push(playerBox(name + "Leg", name + "Pants", legPivot, leg, 4, 12, 4, 0.2, 6, 1));

            var handSwing = side < 0 ? swing : offSwing;
            var otherSwing = side < 0 ? offSwing : swing;
            var stack = side < 0 ? selectedStack() : offhand[0];
            var shoulder = playerPoint(neck, torso, side * (4 + armWidth / 2), 0, 0);
            var activity = constrain((abs(handSwing[0]) + abs(handSwing[1])) / 70, 0, 1);
            var pitch = constrain((-stride + (stack ? 15 : 0)) * (1 - activity) + handSwing[0] + otherSwing[0] * 0.16, -58, 90);
            var armYaw = bodyYaw - turn * handSwing[1];
            var lean = bodyLean * 0.45 + side * 3;
            var hand = side < 0 ? "main" : "off";
            var eatingHand = !preview && this.eating && this.eatSlot === stack && this.eatHand === hand;
            var shieldHand = !preview && stack && stack.id === "shield" &&
                this.lastShieldStack === stack && this.lastShieldHand === hand;
            var shieldRaise = shieldHand ? this.previousShieldPose + (this.shieldPose - this.previousShieldPose) * alpha : 0;
            if (shieldRaise > 0) {
                pitch += ((itemTypes.shield.heldModel.armPitch || 0) - look - pitch) * shieldRaise;
                armYaw += (headYaw - armYaw) * shieldRaise * 0.65;
            }
            var mouth;
            var raise = 0;
            var armLength = 1;
            if (eatingHand) {
                var eatTime = this.eatTicks + alpha;
                raise = constrain(eatTime / 5, 0, 1);
                raise = raise * raise * (3 - 2 * raise);
                var biteBob = max(0, 1 - abs(cos(eatTime * 72))) * 1.4;
                mouth = playerPoint(neck, head, side * 0.7, -1.1 - biteBob, 5.4);
                var reachX = mouth[0] - shoulder[0];
                var reachY = mouth[1] - shoulder[1];
                var reachZ = mouth[2] - shoulder[2];
                var reach = sqrt(reachX * reachX + reachY * reachY + reachZ * reachZ);
                armLength += (constrain(reach / 10.35, 0.45, 1) - 1) * raise;
                var eatLean = atan2(-reachX, reachY);
                var eatPitch = atan2(reachZ, sqrt(reachX * reachX + reachY * reachY));
                pitch += (eatPitch - pitch) * raise;
                armYaw *= 1 - raise;
                lean += (eatLean - lean) * raise;
            }
            if (!preview && this.bowStack) {
                pitch = 75 - look;
                armYaw = headYaw + side * 8;
            }
            var arm = playerAxes(armYaw, pitch, lean);
            if (eatingHand) {
                arm[1][0] *= armLength;
                arm[1][1] *= armLength;
                arm[1][2] *= armLength;
            }
            var zoom = 1 + max(0, arm[1][2]) * max(0, handSwing[1]) * 0.0025;
            var armBox = playerBox(name + "Arm", name + "Sleeve", shoulder, arm, armWidth, 12, 4, 0.22, 6, zoom);
            armBox.grip = playerPoint(armBox.center, arm, 0, 4.35 * zoom, 1.1 * zoom);
            if (eatingHand) {
                for (var axis = 0; axis < 3; axis++) {
                    armBox.grip[axis] += (mouth[axis] - armBox.grip[axis]) * raise;
                }
            }
            armBox.stack = stack;
            armBox.eatBlend = raise;
            armBox.itemPose = shieldRaise;
            armBox.side = side;
            parts.push(armBox);
        }

        parts.sort(function(a, b) {
            return a.center[2] - b.center[2];
        });
        if (!renderer.actor) {
            pushMatrix();
            noSmooth();
            translate(x + this.w / 2, y + renderHeight);
            scale(unit);
        }
        var hurtAge = millis() - this.hurtTime;
        var hurt = !preview && hurtAge >= 0 && hurtAge < 500 && simulationTicks < this.hurtFlashUntilTick;
        for (var p = 0; p < parts.length; p++) {
            var part = parts[p];
            if (!preview && this.embeddedArrows && renderer.actor) {
                renderer.drawEmbeddedArrows(this, part);
            }
            if (part.stack) {
                drawHeldItem(part, renderer);
            }
            drawPlayerBox(part, null, hurt, null, renderer);
        }
        if (!renderer.actor) {
            popMatrix();
        }
    };

    var igniteEntity = function(entity, ticks) {
        if (entity && entity.health > 0 && !waterContact(entity)) {
            var fireProtection = 0;
            var equipment = entity.armorEquipment || [];
            for (var i = 0; i < equipment.length; i++) {
                fireProtection = max(fireProtection, enchantmentLevel(equipment[i], "fire_protection"));
            }
            ticks = floor(ticks * max(0, 1 - fireProtection * 0.15));
            var wasBurning = entity.burnTicks > 0;
            entity.burnTicks = max(entity.burnTicks || 0, ticks);
            if (!wasBurning && entity.burnTicks > 0 && entity.onIgnited) {
                entity.onIgnited();
            }
        }
    };
    var updateEntityFire = function(entity) {
        if (!entity.burnTicks || entity.health <= 0) {
            return;
        }
        if (waterContact(entity)) {
            entity.burnTicks = 0;
            return;
        }
        entity.burnTicks--;
        if (simulationTicks % 20 === 0 && entity.damage) {
            entity.damage(1, "fire");
        }
    };

