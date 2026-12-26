# 《星屑遗迹》源码与符号速查索引（SYSTEM_INDEX）

> 自动生成于 2026-12-26 19:55 · 对应目录：`development-v5.16.1-preview81/src/`（共 88 个文件，35444 行）
> 用法：先在此表定位模块与函数行号，再用 `read_file(StartLine, EndLine)` 精确读取。标有 `⚠超长单行` 的行禁止整行直读。

## ⚠ 超长单行防误读清单（勿整块直读，会瞬间吃满 46KB 截断）
- `js/core/world-entry.js:1` (2180 chars)、`js/ui/inventory-legacy.js:115` (3622 chars)、`js/ui/inventory-legacy.js:116` (2117 chars)、`js/chapter3/world.js:142` (2044 chars)、`js/chapter3/lift-train-and-locks.js:633` (2032 chars)、`js/chapter2/scenes.js:1` (3266 chars)、`js/ui/parchment-map.js:246` (4669 chars)、`js/ui/parchment-map.js:525` (6348 chars)、`js/ui/parchment-map.js:683` (4630 chars)

## 入口与内联主脚本 (`root`)
- **`index.html`** (122.0KB, 1314L)
- **`ui-foreground.svg`** (7.0KB, 56L)
- **`ui-archive-art.svg`** (8.3KB, 89L)

## 样式表 (`css`)
- **`css/frontend-screens.css`** (24.7KB, 366L)
- **`css/inventory-star-ring.css`** (20.1KB, 659L)
- **`css/stardust-ui-luxury.css`** (26.6KB, 777L)
- **`css/ui-v69-clarity.css`** (39.4KB, 1392L)

## 菜单、地图、星环、星引与 HUD (`js/ui`)
- **`js/ui/startup.js`** (0.2KB, 2L)
- **`js/ui/save-slots.js`** (19.8KB, 378L)：`MAX_SLOTS`:3, `report`:30, `requireSlot`:34, `assertCurrent`:37, `liveData`:43, `validSnapshot`:48, `readSnapshot`:52, `applyChanges`:59, `saveLive`:81, `syncActive`:96, `summarize`:103, `list`:151, `stopOutgoingPage`:161, `replaceActive`:166 …(+8)
- **`js/ui/settings-model.js`** (2.2KB, 63L)：`merge`:10, `read`:25, `persist`:44, `set`:49, `subscribe`:58
- **`js/ui/ui-manager.js`** (5.8KB, 127L)：`focus`:11, `move`:16, `sync`:32, `register`:58, `game`:62, `adjust`:66, `standard`:75, `route`:92, `start`:114
- **`js/ui/controls.js`** (27.4KB, 455L)：`stardustBindable`:16, `stardustReadable`:20, `stardustUpPrefix75`:21, `artKey72`:26, `crestCombo72`:27, `crestHint72`:30, `stardustResetSlotTable`:31, `stardustMap`:34, `stardustApply`:45, `stardustSyncKeyLabels449`:55, `stardustSaveSlots`:67, `stardustLoad`:76, `stardustFeedback`:120, `stardustRenderKeys`:124 …(+19)
- **`js/ui/pause-explore-and-tutorial.js`** (25.1KB, 234L)：`returnToChapters`:6, `readable455`:73, `lessonCards455`:74, `renderLesson455`:83, `openLesson455`:84, `closeLesson455`:85, `explorerLayout455`:90, `renderMap455`:94, `stopMilestone456`:117, `milestoneNote456`:118, `triggerMilestoneFx63`:123, `drawMilestoneFx63`:139, `playMilestone456`:179
- **`js/ui/inventory-legacy.js`** (25.0KB, 191L ⚠超长行:115,116)：`relics459`:3, `saveRelics459`:5, `own459`:6, `volley459`:7, `equippedCrest72`:8, `detonateEmber74`:12, `fireOrb459`:58, `orbBossDamage459`:77, `collectionTick459`:78, `bagOpen459`:81, `bag459`:82, `style459`:84, `openBag459`:85, `closeBag459`:86 …(+16)
- **`js/ui/mobile-input.js`** (21.6KB, 183L)：`mobile05IsPhone`:12, `mobile05CanAct`:13, `mobile05Clear`:14, `mobile05Pointer`:19, `touchButton72`:51, `syncTouchSkills72`:61, `mobile05CloseMore`:75, `mobile05Map`:79, `mobile05OpenMore`:80, `mobile05Sync`:84, `mobile05Mount`:100
- **`js/ui/main-menu.js`** (36.0KB, 618L)：`CH21`:3, `MOON_AREA21`:12, `RECENT21`:13, `ROMAN_SLOTS21`:15, `readRecent21`:27, `writeRecent21`:28, `ago21`:29, `readSaves21`:32, `saveSentence21`:47, `pickDefault21`:52, `refresh21`:57, `renderActiveSlot21`:59, `renderSlots21`:73, `render21`:112 …(+37)
- **`js/ui/engravings.js`** (14.2KB, 165L)：`srToast21`:7, `srHp21`:8, `SR_LAMP_KEY21`:11, `SR_CAPACITY_COSTS21`:12, `SR_MAX_CAPACITY21`:13, `SR_ENGRAVES21`:14, `srLoadLamp21`:32, `srLampSave21`:51, `srEquip21`:52, `srEngrave21`:60, `srExpand21`:69, `srSessionReset21`:75, `srLampPickup21`:77, `srVigil21`:91 …(+8)
- **`js/ui/star-guide-and-pause.js`** (27.4KB, 427L)：`srForgeTarget21`:3, `srWindTarget21`:29, `srGuideTarget21`:95, `SR_GATHER21`:103, `srGuide21`:105, `srWispAnchor21`:112, `srWispLaunch21`:113, `srWispPos21`:119, `srWispTick21`:125, `srWispDraw21`:134, `srForgeExtras21`:159, `srArcTick21`:169, `srArcDraw21`:177, `srForestExtras21`:188 …(+11)
- **`js/ui/forge-panel.js`** (13.1KB, 138L)：`g30Panel`:2, `g30Open`:8, `g30Cv`:9, `NPAL30`:10, `g30DrawNeedle`:16, `g30Stats`:45, `g30Render`:46, `growthOpen30`:69, `growthClose30`:70, `g30HoldStart`:74, `g30HoldEnd`:76, `g30Forge`:77, `g30Btn`:94
- **`js/ui/inventory-keyboard.js`** (5.1KB, 81L)：`bagZone37`:4, `bagItems37`:5, `bagTabs37`:6, `bagCurItem37`:7, `bagFocus37`:8, `bagNeighbor37`:17, `bagTabStep37`:27, `bagTick37`:33, `bagZoneKey37`:35
- **`js/ui/hud-and-wall-rendering.js`** (21.7KB, 261L)：`side37`:8, `count37`:11, `area37`:12, `menu37`:13, `HUD37`:15, `hudArea37`:16, `hudAreaName37`:21, `hudTick37`:27, `w37h`:97, `W37_RUNE`:100, `w37Roots`:101, `w37Label`:131, `W37_GONE`:138, `w37ForestKey`:139 …(+5)
- **`js/ui/parchment-map.js`** (71.3KB, 1072L ⚠超长行:246,525,683)：`MAP37_GEO`:8, `M37C`:700, `M37_REG`:701, `m37X`:711, `m37Area`:712, `M37_LINKS`:714, `M37V`:717, `m37Save`:719, `m37Mark`:726, `m37MarkRect`:730, `m37Seed`:732, `m37MarkT`:743, `M37`:752, `m37`:753 …(+37)
- **`js/ui/map-travel-and-input.js`** (19.7KB, 249L)：`m37Chrome`:2, `m37Sfx`:23, `map37Open`:29, `m37FinishClose`:45, `map37Close`:49, `m37Tick`:55, `m37TravelSetup`:78, `m37Pick`:95, `m37Go`:101, `m37Journal`:127, `mapKey37`:139, `m37Local`:188, `m37Up`:200
- **`js/ui/inventory-star-ring.js`** (26.5KB, 605L)：`v42EnsureAudio`:4, `v42EnsureCanvas`:69, `v42StartFxLoop`:90, `v42SpawnBurst`:209, `v42PlaySocketAnim`:231, `renderArtActions`:310, `v42RenderNodeDetail`:341, `v42RenderCrest`:377
- **`js/ui/dev-tools.js`** (38.8KB, 759L)：`beginPractice`:29, `discardPractice`:38, `addTestRelics`:70, `applyGifts`:77, `setFeather`:99, `unlockLampSkills`:113, `unlockAll`:118, `equip`:129, `launch`:153, `moonGate`:166, `moonSeal`:171, `moonBoss`:182, `moonTargets`:188, `forestGuardians`:212 …(+37)
- **`js/ui/touch-selection.js`** (15.9KB, 265L)：`stardustInitTouch`:5, `clearInput`:84, `clean`:85, `measure`:90, `defaults`:95, `topEdge`:96, `overlap`:97, `render`:98, `choose`:137, `start`:150, `finish`:163, `appearance`:207, `snapshot`:215, `restore`:216 …(+3)
- **`js/ui/key-settings.js`** (0.3KB, 4L)
- **`js/ui/fullscreen.js`** (3.6KB, 39L)：`hint`:8, `unlock`:9, `lockJournal`:10, `enter`:16, `toggle`:21, `sync`:24, `init`:32
- **`js/ui/hud-measure.js`** (0.9KB, 9L)
- **`js/ui/options.js`** (17.8KB, 354L)：`mountDeviceSettings69`:2, `selectTab`:42, `makeRow`:53, `makeSlider`:66, `makeToggleBtn`:87, `renderKeySummary`:164, `init`:298

## 核心引擎、物理绘图与音频 (`js/core`)
- **`js/core/runtime.js`** (27.3KB, 521L)：`LOWER_VIEW_SPLIT`:5, `shaftEase`:7, `resetShaftView`:11, `stepShaftView`:16, `titleBgm43`:28, `titleAudioHint43`:29, `titleAudioUnlock43`:30, `titleVolume43`:31, `setBgmLevel69`:37, `refreshBgm69`:44, `sfxOutput69`:47, `wantsTitleBgm43`:62, `dismissTitleAudioHint43`:63, `syncTitleBgm43`:71 …(+31)
- **`js/core/world-entry.js`** (11.3KB, 136L ⚠超长行:1)：`setup`:1
- **`js/core/attack-input.js`** (2.8KB, 57L)：`comboKeyAt`:7, `comboTravel`:16, `aimFromInput`:23, `resetAimVisual`:30, `attackArcHits`:31, `tapAssistAngle`:36, `queueTouchSlash`:37, `finishAttackPointer`:48
- **`js/core/world-drawing.js`** (61.4KB, 855L)：`drawSnowAvatar`:2, `srReady`:38, `forestStar448`:39, `forestDrawMarker448`:40, `forestDrawRouteCue448`:185, `forestDrawBoss448`:192, `forestDrawBossTelegraph448`:209, `forestFireflies453`:225, `forestDrawFireflies453`:226, `forestDrawWorld`:227, `drawShaftShade`:279, `poly`:288, `forestMoth61`:544, `drawChibiSlime62`:580 …(+7)
- **`js/core/dialogue-audio-and-rewards.js`** (51.9KB, 1081L)：`openBubble81`:46, `tickWorldBubbles81`:55, `drawWorldBubbles81`:61, `dlgVoiceTick81`:116, `dlgInferSkin81`:139, `dlgSyncChoices81`:146, `dlgStopType81`:152, `dlgFinishType81`:157, `dlgRenderDots81`:166, `showDialoguePage18`:175, `openDialogue18`:222, `closeDialogue18`:257, `dlgAdvance81`:279, `keeperHint18`:308 …(+20)
- **`js/core/chapter-transitions-and-rendering.js`** (23.8KB, 281L)：`FF_START23`:7, `ff23`:8, `ffInit23`:9, `moonInitMapBase23`:13, `ffTick23`:14, `ffDraw23`:37, `ffHud23`:51, `EMBER_BRAZ23`:60, `ember23`:61, `emberStart23`:62, `emberTick23`:72, `emberSky23`:87, `emberWorld23`:99, `emberHud23`:115 …(+21)
- **`js/core/characters.js`** (41.5KB, 539L)：`HERO28`:8, `hero28Tint`:9, `hero28Chain`:10, `hero28ChainStep`:11, `hero28Pose`:20, `hero28Update`:33, `hero28Ghost`:54, `hero28Leg`:64, `hero28Arm`:70, `hero28Draw`:76, `hero28Feet`:170, `hero28FrontArm`:180, `hero28Slash`:213, `hero28SnowBack`:240 …(+9)
- **`js/core/music-cues-and-revisits.js`** (8.9KB, 99L)：`FORGE_STING35`:1, `RV33_KEY`:12, `RV33`:13, `rv33Save`:14, `rv33Feather`:15, `RV33_EYES`:16, `rv33Eye`:22, `rv33Setup`:23, `rv33Tick`:25, `rv33Draw`:44, `RV33_NEWS`:65, `rv33News`:71, `rv33Beckon`:73, `rv33Cards`:94
- **`js/core/starmap-companion.js`** (6.2KB, 61L)：`STAR37`:5, `STAR37_LINES`:6, `star37Say`:7, `star37Sketch`:8, `star37Update`:10, `star37Draw`:21

## 第一章 · 月影遗迹 (`js/chapter1`)
- **`js/chapter1/explore.js`** (18.8KB, 222L)：`MOON_SAVE`:2, `MOON_LEGACY_SAVE`:3, `moonLoad`:7, `moonWrite`:11, `moonSay`:15, `moonRespawn`:16, `moonLampActivate`:24, `moonHealCheck`:27, `moonInitMap`:32, `moonFreshProgress`:96, `moonInstallBridge`:97, `moonAddExploration`:100, `moonSaveExploration`:123, `moonExploreUpdate`:124 …(+4)
- **`js/chapter1/drawing.js`** (8.0KB, 146L)：`moonDrawLayer`:1, `moonDrawEnvironment`:8, `moonBuildStone`:63, `moonDrawStone`:99, `moonDrawLamps`:114, `moonDrawDeath`:137
- **`js/chapter1/three-tier-map.js`** (37.5KB, 551L)：`MOON_UP22`:8, `MOON_LAMPS22`:9, `MOON_SAFE_X22`:10, `moonSafeY22`:11, `MOON_SEALS22`:12, `MOON_GATE22`:13, `moonPhaseT22`:14, `moonHintOnce22`:16, `moonSeals22`:17, `moonHasSeal22`:18, `PHASE_LAMPS73`:21, `resetSealFx73`:27, `phaseMask73`:28, `lampCount73`:29 …(+30)
- **`js/chapter1/crescent-trial.js`** (17.8KB, 465L)：`TOMB73`:2, `tombGround73`:4, `tombActive73`:5, `tombRitual73`:6, `tombNeeds73`:7, `tombReset73`:8, `tombPrompt73`:13, `tombTrialCast73`:20, `tombInteract73`:25, `tombSpawn73`:37, `tombParry73`:45, `tombStep73`:52, `tombSlash73`:124, `tombTick73`:138 …(+18)
- **`js/chapter1/scene-layers.js`** (8.0KB, 97L)：`SC23_SRC`:1, `SC23`:6, `sc23Ok`:8, `moonStyleF23`:9, `sc23Strip`:10, `sc23Falls`:19, `moonFF23`:26, `moonFireflies23`:27, `moonEnv23`:35, `moonGrassPat23`:66, `moonGrass23`:67, `moonDecor23`:68, `moonFg23`:87, `moonFront23`:88

## 第二章 · 幽蓝深林 (`js/chapter2`)
- **`js/chapter2/world.js`** (47.0KB, 474L)：`CH2_ART`:2, `forestLabel60`:13, `forestPillLabel65`:20, `forestGroundArt61`:36, `forestChest60`:46, `FOREST_SAVE`:53, `FOREST_FLOOR`:54, `FOREST_ARENA`:55, `FOREST_ROUTES`:75, `FOREST_GATES22_DATA`:87, `FOREST_FLASKS452`:94, `FOREST_CP_NAMES`:95, `FOREST_AREA_NAMES`:96, `FOREST_TRIALS`:97 …(+32)
- **`js/chapter2/scenes.js`** (25.0KB, 279L ⚠超长行:1)：`SC22_SRC`:1, `SC22`:5, `sc22Ok`:7, `sc22Img`:8, `sc22Size`:11, `sc22Rng`:12, `sc22Glow`:13, `sc22Tint`:14, `sc22GlowCyan`:15, `sc22Vig`:16, `sc22Vignette`:17, `FL22`:24, `sc22Forest`:29, `sc22ForestInit`:30 …(+21)
- **`js/chapter2/route-revision.js`** (8.9KB, 108L)：`FOREST_GATES22`:3, `srFreeze22`:4, `srGateAwake22`:5, `srGateLabel22`:12, `gatePanel22`:13, `srGateClose22`:15, `srGardenOption66`:16, `srGateTravel22`:26, `srGateFlash22`:35, `srGateUse22`:36, `forestDrawPortal448`:60, `forestDrawLantern448`:84, `srTwigHinted22`:102, `srTwigHint22`:103
- **`js/chapter2/giant-tree.js`** (32.3KB, 825L)：`harpReward60`:1, `GT54_INNER_BOUNDS`:16, `GT54_WEST_BOUNDS`:17, `GT54_LAMPS`:19, `GT54_HARP_STRINGS`:26, `GT54_HARP_CODE`:32, `GT54_STELE`:33, `GT54_CACHE`:34, `GT54_LATCH`:35, `GT54_CRYSTAL`:36, `GT54`:38, `gt54LampCount`:58, `gt54InInner`:63, `gt54InWest`:67 …(+8)
- **`js/chapter2/vine-gate.js`** (17.1KB, 445L)：`VG54_WALL`:7, `VG54_VEIL`:8, `VG54`:10, `vg54SpawnRootLeaves`:19, `vg54SpawnLeaves`:37, `vg54OpenWall`:54, `vg54DrawVeilAndRetract`:200, `vg54DrawRootThicket`:289
- **`js/chapter2/spore-forest.js`** (19.0KB, 504L)：`SF54_BUDS_DEF`:4, `SF54_THORNS`:20, `SF54`:30, `sf54SpawnSpores`:40, `sf54SyncDynamicWorld`:57, `sf54BounceBud`:94, `sf54CheckPogoHit`:116, `sf54HitThorn`:129, `sf54DrawArchitecture`:302, `sf54DrawThorn`:341, `sf54DrawWorld`:412
- **`js/chapter2/forest-ecology.js`** (5.0KB, 137L)：`ECO54_LANTERN_DEFS`:8, `ECO54`:24, `eco54DrawLanterns`:87
- **`js/chapter2/boss-warden54.js`** (30.2KB, 678L)：`bossHint`:15, `clearCast`:22, `expose`:30, `prepare`:57, `volley`:80, `whip`:91, `bounce`:109, `hazard`:136, `erupt`:139, `active`:143, `oval`:234, `stroke`:237, `ring`:240, `lotusBloom`:243 …(+4)
- **`js/chapter2/emerald-abyss.js`** (40.6KB, 931L)：`EA59_PLATFORMS`:2, `EA59_BRIDGE`:9, `EA59_WINDS`:11, `EA59_SAFE`:12, `EA61_RUNS`:17, `EA59_BUDS`:23, `EA61_LIPS`:24, `EA59_STARS`:44, `ea59AddStars`:46, `ea59Platform`:50, `ea59Wind`:54, `ea59Bridge`:57, `EA59_OBJECTS`:60, `nestTrialActive62`:67 …(+38)

## 战斗、星能、成长与一二章首领 (`js/battle`)
- **`js/battle/chapter1-2-bosses.js`** (11.4KB, 153L)：`forestBatUpdate448`:2, `forestBossDamage448`:17, `forestBossUpdate`:31, `moonBossDamage451`:77, `moonBossUpdate451`:84, `moonBossDraw451`:122, `moonChaseArc73`:135
- **`js/battle/supplies-and-root-bloom.js`** (33.6KB, 424L)：`journey452`:2, `supplyMax452`:5, `supplyState452`:8, `journeySave452`:9, `journeyNotice452`:10, `refillFlask452`:11, `useFlask452`:16, `rewardTick452`:27, `rewardDescription452`:35, `flaskButton452`:36, `supplyHud452`:45, `rootAtmosphere454`:50, `rootRainJar454`:58, `rootTree454`:59 …(+21)
- **`js/battle/physics-and-collisions.js`** (26.0KB, 359L)：`enemyShotSolid`:2, `enemyShotWall`:5, `enemyCanShoot`:15, `stopEnemyShot`:19, `fireCrest72`:30, `shoot72`:33, `update`:51, `bossBullet`:313, `fireBossPattern`:317
- **`js/battle/pogo.js`** (7.7KB, 135L)：`POGO24`:3, `pogoBox24`:4, `pogoOverlap77`:5, `pogoBounce24`:6, `pogoStart24`:17, `pogoTick24`:53, `pogoDraw24`:126
- **`js/battle/growth.js`** (34.6KB, 368L)：`SPEAR_WINDUP62`:10, `STAR_ARTS_REG`:11, `g30HasArt`:32, `g30BridgeArts72`:44, `g30Save`:47, `g30SkillEquipped`:48, `g30SetArtSlot`:49, `g30LearnArt`:55, `g30ChangeDust`:62, `growthMaxHp30`:67, `growthHpText30`:68, `NEEDLE30`:70, `CORES30`:77, `CH30`:84 …(+46)
- **`js/battle/star-energy-and-skills.js`** (45.7KB, 1097L)：`g30En`:4, `C30`:5, `C30_DELAY`:6, `g30EnRender`:7, `g30EnGain`:9, `g30EnSpend`:10, `C30S`:12, `MEND_SND58`:56, `mendLabel41`:116, `mendStill41`:122, `startMend41`:126, `endMend41`:140, `tickMend41`:161, `drawMendHeart58`:284 …(+30)

## 第三章 · 烬星熔城 (`js/chapter3`)
- **`js/chapter3/world.js`** (56.9KB, 473L ⚠超长行:142)：`FORGE460_KEY`:2, `FW460`:3, `forgeRoomData460`:4, `forgePalette460`:10, `forgeRooms460`:11, `forgeVertical460`:12, `forgeEdges460`:13, `forgeShaftOffset460`:16, `forgeStairOffset460`:17, `forgeLampIds460`:18, `forgeNotes460`:19, `forgeFresh460`:20, `forge460`:21, `forgeDoors460`:22 …(+44)
- **`js/chapter3/scenery.js`** (42.4KB, 508L)：`forgeArchArt04`:5, `forgeGlowArt04`:9, `forgePipeArt04`:12, `forgeWindowArt04`:16, `forgeRoomSkinArt04`:23, `forgeCylinderArt04`:115, `forgeHeroMachineArt04`:121, `forgeRoomDetailArt04`:175, `forgeDrawDoor460`:233, `forgeBreakTick460`:331, `forgeBoundsView05`:346, `forgePassageOpen05`:351, `forgeAperturesView05`:365, `forgeRoomViewPlan04`:375 …(+8)
- **`js/chapter3/route-and-machinery.js`** (28.8KB, 320L)：`forgeSegmentHit05`:3, `forgePlayerWallHit05`:11, `forgePower06`:25, `forgeCycle06`:26, `forgeReplay06`:27, `forgeSound06`:42, `forgeFlow06`:63, `forgeDial06`:67, `forgeWheel06`:70, `forgeMapSize06`:129, `forgeMapLocate06`:130, `forgeOperation07`:151, `forgeSteam07`:161, `forgeLoad07`:164 …(+5)
- **`js/chapter3/power-and-trials.js`** (24.4KB, 239L)：`forgeCommission09`:32, `forgeSeals09`:35, `forgeNewEnemy09`:49, `forgeRay09`:50, `forgeEnemyShot09`:51, `forgeEnemyGround09`:52, `forgeEnemyStep09`:59, `forgeStart09`:113, `forgeFail09`:121, `forgeRetry09`:124, `forgeFinish09`:125, `forgeTick09`:130
- **`js/chapter3/pressure-and-platforms.js`** (30.8KB, 388L)：`forgeLavaRelevant10`:4, `forgeCanSee10`:23, `forgeEnemyBox10`:46, `forgeEliteResolve10`:47, `forgeStartTrial460`:67, `forgeResetTrial460`:71, `forgePressure10`:72, `forgeTrialTick460`:73, `forgePressureLock10`:74, `forgeDrawPress10`:89, `forgeDrawEnemy10`:102, `forgeTrialDraw460`:264, `forgeTrialHud460`:272, `forgeFullLife11`:324 …(+5)
- **`js/chapter3/industrial-art.js`** (27.4KB, 303L)：`forgeDiscArt12`:20, `forgeEllipseArt12`:23, `forgeCastArt12`:26, `forgeRivetsArt12`:34, `forgePipeArt12`:37, `forgeWheelArt12`:43, `forgeGaugeArt12`:49, `forgeWallLampArt12`:54, `forgeWallArt12`:59, `forgeCityApertureArt12`:81, `forgeHouseArt12`:104, `forgeRadiatorArt12`:110, `forgeStackArt12`:115, `forgeCoalArt12`:121 …(+2)
- **`js/chapter3/workshop.js`** (13.9KB, 234L)：`forgeAct2HatchOpen78`:11, `forgeCanStartEscape12`:55, `forgeStageHint12`:56, `forgeSpawnPortals12`:77, `forgeChooseSpawn12`:91, `forgeQueueArrival12`:101, `forgeArrivalHold12`:106, `forgeDrawArrivals12`:212
- **`js/chapter3/lift-train-and-locks.js`** (49.3KB, 892L ⚠超长行:633)：`forgePressureLanding13`:51, `forgeGrilleFromRight13`:54, `forgeGrilleHint13`:57, `forgeLiftStep13`:136, `forgeShuttleStep132`:177, `forgePressureJet13`:268, `forgePressureFront132`:275, `forgeNameplate12`:397, `forgeDrawLava12`:402, `forgeDrawVent12`:446, `forgeDrawControl12`:515, `forgeDrawBoarding12`:634, `forgeStartRide12`:645, `forgeRideTick12`:651 …(+7)
- **`js/chapter3/music.js`** (23.7KB, 536L)：`forgeMusicStage14`:15, `forgeAlignMusic14`:20, `forgeBossReady14`:48, `forgePressureAlarm15`:235, `forgeGateNear15`:302, `forgePressureExitClosed15`:307, `forgeBagOwns15`:418, `stepBag4511`:453, `forgeDrawArchiveLatch16`:468, `forgeAtMusicCue16`:511, `forgeFadeLength16`:529
- **`js/chapter3/boss-agnes.js`** (15.7KB, 389L)：`forgeWardenReset17`:33, `forgeWardenStartFight17`:96, `forgeWardenSet17`:179, `forgeWardenPrepare17`:185, `forgeWardenEffect17`:202, `forgeWardenFire17`:206, `forgeWardenStrike17`:216, `forgeWardenTick17`:237, `forgeWardenDefeat17`:323, `forgeWardenDamage17`:343, `forgeWardenMelee17`:366, `forgeWardenShot17`:373
- **`js/chapter3/boss-agnes-art.js`** (16.5KB, 335L)：`forgeDrawWardenHall17`:1, `forgeDrawWardenActor17`:40, `forgeDrawWardenEffects17`:143, `forgeWardenShake17`:225, `forgeDrawWardenWorld17`:230, `forgeDrawWardenHud17`:285
- **`js/chapter3/pressure-shaft.js`** (18.1KB, 439L)：`shaftTiles19`:24, `shaftReplace19`:46, `shaftRestore19`:80, `steamColumn19`:135, `shaftJetPhase19`:143, `shaftTurretsStep19`:148, `drawShaftRoom19`:281, `shaftSection19`:304, `drawSteamColumn19`:325, `drawPressure19`:358
- **`js/chapter3/boss-entrance-and-relays.js`** (15.1KB, 354L)：`forgeWardenCanWake20`:8, `forgeWardenPose20`:13, `forgeWardenArenaTick20`:22, `drawWardenWake20`:49, `forgeWardenContact20`:60, `sentryStatus20`:80, `drawSentryRelays20`:151, `eliteJets20`:211, `openKeeper20`:245
- **`js/chapter3/scene-layers.js`** (23.8KB, 326L)：`FG22_THEME`:3, `forgeEnsureSky76`:18, `sc22Rooms`:86, `sc22RoomPlan`:87, `textureRect39`:105, `windTexture39`:137, `windTexturePath39`:141, `sc22ForgeView`:148, `sc22Par`:149, `sc22Prop`:150, `forgeRoomArt21`:157, `sc22ForgeFront`:232, `sc22Grate`:240, `forgeDrawPlatform10`:241 …(+4)
- **`js/chapter3/escape-and-enemies.js`** (34.9KB, 472L)：`STEAM22`:6, `steamPuff22`:7, `steamPuffSprite22`:8, `STEAM_VENTS26`:19, `forgeSteamStep22`:20, `forgeSteamDraw22`:52, `forgeDrawLamp22`:91, `FORGE_LOCKERS22`:141, `FORGE_LAUNCH22`:142, `forgeLockerStar22`:143, `forgeLocker22Pos`:144, `forgeLockerOpen22`:145, `forgeTerrain22`:146, `forgeGeometryBase22`:169 …(+22)
- **`js/chapter3/molten-trials.js`** (15.5KB, 369L)：`FORGE_EMBER_ALTAR74`:2, `FORGE_SIEGE_BELL74`:3, `FORGE_SIEGE_BOUNDS74`:4, `forgeRitualActive74`:10, `forgeAegisTrialCast74`:11, `forgeAegisTestHit74`:17, `forgeStartRitual74`:25, `forgeStartAegisTest74`:34, `forgeStartSiege74`:41, `forgeCancelSiege74`:50, `forgeSpawnSiegeWave74`:61, `forgeDrawMoltenProps74`:252, `forgeDrawRitualOverlay74`:320
- **`js/chapter3/escape-shaft.js`** (12.0KB, 210L)：`SHAFT28`:33, `shaft28VentPhase`:38, `shaft28Init`:45, `shaft28Temp`:49, `shaft28Pop`:57, `shaft28BobY`:58, `arenaMusic24`:208

## 第四章 · 风下长街 (`js/chapter4`)
- **`js/chapter4/world-and-wind.js`** (61.2KB, 773L)：`SC23W_SRC`:1, `SC23W`:5, `sc23wOk`:7, `WIND_SAVE23`:8, `wind23`:9, `WIND_HOUSES23`:13, `WIND_AWN23`:31, `windLayout23`:35, `WIND_LAMPS23`:68, `WIND_STARS23`:70, `windFresh23`:74, `windLoad23`:75, `windWrite23`:76, `windFlag23`:77 …(+54)
- **`js/chapter4/encounters.js`** (21.7KB, 246L)：`windComplete24`:5, `WIND_BUNTING24`:14, `WIND_MILLS24`:15, `windDecor24`:16, `windBreak24`:28, `windGliding24`:34, `windGlideTick24`:35, `windGlideDraw24`:40, `windMobs24`:50, `windMob24`:51, `windMobBox24`:52, `windMobsInit24`:53, `windKiteRecover24`:60, `windMobHurt24`:66 …(+16)
- **`js/chapter4/boss-and-rendering.js`** (23.4KB, 244L)：`KITE24`:8, `windKiteStart24`:9, `windKiteReset23`:11, `windKiteVuln24`:12, `windKiteBox24`:13, `windBellBox24`:14, `windKiteHurt24`:15, `windKiteMelee24`:21, `windKiteTick23`:23, `windToll24`:85, `windKiteDraw23`:86, `windKiteHud24`:114, `WCACHE24`:146, `wCached24`:147 …(+11)
- **`js/chapter4/music.js`** (1.7KB, 20L)：`WIND_MUSIC24`:2, `WIND_ZONES24`:7, `windMusicKey24v`:8, `windMusicKey24`:9
- **`js/chapter4/town-expansion.js`** (71.5KB, 947L)：`WIND_FY31`:6, `WIND_ROOMS31`:7, `windLampStats31`:34, `windTalkLines31`:35, `windInspectLines31`:69, `WIND_KITES31`:102, `WIND_MILL31`:104, `windEastLayout31`:105, `WIND_GLASS31`:124, `windDoorSfx31`:130, `windEnterRoom31`:131, `windLeaveRoom31`:134, `windRoomAt31`:137, `windDoorOf31`:163 …(+17)

## js/chapter5 (`js/chapter5`)
- **`js/chapter5/world.js`** (22.6KB, 449L)：`MIRROR_SAVE55`:3, `MIRROR_Y55`:4, `MIRROR_WORLD55`:5, `M55_ZONES`:9, `M55_LAMPS`:22, `M55_WELLS`:34, `mirrorFresh55`:45, `mirrorSaveIssue55`:58, `mirrorLoad55`:74, `mirrorWrite55`:86, `mirrorFlag55`:94, `mirrorSet55`:95, `mirrorZoneAt55`:97, `mirrorSay55`:117 …(+8)
- **`js/chapter5/mirror-renderer.js`** (31.5KB, 736L)：`CH5_ART`:4, `MC55`:16, `mirrorWaterY55`:48, `mirrorRegionWeights55`:55, `mirrorEnv55`:69, `mirrorBackdrop55`:239, `mirrorDrawPlatform55`:328, `mirrorWorld55`:436, `mirrorFront55`:630
- **`js/chapter5/mirror-mechanics.js`** (19.3KB, 415L)：`mirrorBounce55`:3, `mirrorSetupMechanics55`:6, `mirrorTrace55`:19, `test`:28, `mirrorScatter55`:51, `mirrorParticles55`:58, `mirrorFoot55`:72, `mirrorTwin55`:97, `mirrorMelee55`:112, `mirrorReady55`:132, `mirrorEchoTrigger55`:135, `mirrorTarget55`:157, `mirrorPanel55`:172, `mirrorRest55`:185 …(+9)
- **`js/chapter5/enemies.js`** (8.8KB, 209L)：`mirrorSpawnEnemies55`:2, `mirrorBreakShield55`:23, `mirrorDamage55`:27, `mirrorHitEnemies55`:37, `mirrorLaser55`:46, `mirrorLaserTick55`:51, `mirrorLaserDraw55`:56, `mirrorTickEnemies55`:63, `mirrorDrawEnemies55`:136
- **`js/chapter5/boss-tide.js`** (12.1KB, 301L)：`mirrorArena55`:3, `mirrorCore55`:13, `mirrorBossInit55`:16, `mirrorBossReset55`:23, `mirrorComplete55`:28, `mirrorEndMove55`:35, `mirrorTideWin55`:39, `mirrorPhase55`:50, `mirrorTideHit55`:64, `mirrorBossMelee55`:75, `mirrorTideCast55`:89, `mirrorTideVolley55`:106, `mirrorTideMove55`:119, `mirrorBossTick55`:137 …(+2)
- **`js/chapter5/transition-and-music.js`** (9.6KB, 229L)：`MIRROR_MUSIC55`:4, `mirrorMusicKey55`:15, `startWindToMirrorGlide55`:25, `drawWindToMirrorGate55`:33, `drawWindToMirrorOverlay55`:77

## js/dev (`js/dev`)
- **`js/dev/qa-bridge.js`** (31.7KB, 728L)：`qaTick`:704
