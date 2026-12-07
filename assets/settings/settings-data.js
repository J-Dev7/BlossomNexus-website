window.NexusSettingsData = {
  "cards": [
    {
      "id": "JOBS_TRACKER",
      "page": "JOBS",
      "title": "Jobs Tracker",
      "subtitle": "Track earnings, XP, and sessions",
      "icon": "jobs_card_hd.png",
      "count": 15,
      "rows": [
        {
          "type": "section",
          "label": "Jobs Tracker"
        },
        {
          "type": "toggle",
          "label": "Capture job rewards",
          "key": "economy.capture",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show Jobs HUD",
          "key": "economy.enabled",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show Jobs HUD header",
          "key": "economy.showHeader",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Lifetime total",
          "key": "economy.showLifetime",
          "value": true
        },
        {
          "type": "addButton",
          "label": "Set"
        },
        {
          "type": "toggle",
          "label": "Stopwatches",
          "key": "economy.showStopwatch",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Hourly rates",
          "key": "economy.showRates",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Segment money",
          "key": "economy.showSegmentMoney",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Segment XP",
          "key": "economy.showSegmentXp",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Session money",
          "key": "economy.showSessionMoney",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Session XP",
          "key": "economy.showSessionXp",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Keep sessions per realm until restart",
          "key": "economy.persistentRealmSessions",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Automatic one-hour segments",
          "key": "economy.autoResetSegment",
          "value": true
        },
        {
          "type": "slider",
          "label": "Tracking HUD scale",
          "key": "economy.scale",
          "value": 1.0,
          "min": 0.6,
          "max": 2.0,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Tracking HUD opacity",
          "key": "economy.backgroundOpacity",
          "value": 0.55,
          "min": 0.0,
          "max": 1.0,
          "step": 0.05
        }
      ],
      "sourceMethod": "buildJobs"
    },
    {
      "id": "SEGMENT_CONTROLS",
      "page": "JOBS",
      "title": "Segment Controls",
      "subtitle": "Control active tracking segments",
      "icon": "job_segment_card.png",
      "count": 5,
      "rows": [
        {
          "type": "action",
          "label": "Pause segment"
        },
        {
          "type": "action",
          "label": "Stop, archive, and reset"
        },
        {
          "type": "action",
          "label": "Clear segment history"
        },
        {
          "type": "action",
          "label": "Clear session history"
        }
      ],
      "sourceMethod": "buildJobs"
    },
    {
      "id": "ORE_TRACKER",
      "page": "ORE_TRACKER",
      "title": "Ore Tracker",
      "subtitle": "Track configured ores by segment",
      "icon": "ore_card.png",
      "count": 2,
      "rows": [
        {
          "type": "section",
          "label": "Ore Tracker"
        },
        {
          "type": "toggle",
          "label": "Track configured ores during segments",
          "key": "oreTracker.enabled",
          "value": true
        }
      ],
      "sourceMethod": "buildOreTracker"
    },
    {
      "id": "COOLDOWN_HUD",
      "page": "COOLDOWNS",
      "title": "Cooldown HUD",
      "subtitle": "Configure cooldown display modes",
      "icon": "cooldowns_hud_style_card.png",
      "count": 16,
      "rows": [
        {
          "type": "section",
          "label": "Cooldown HUD"
        },
        {
          "type": "toggle",
          "label": "Show Cooldowns HUD",
          "key": "cooldowns.enabled",
          "value": true
        },
        {
          "type": "cycle",
          "label": "Cooldown HUD mode",
          "key": "cooldowns.hudMode",
          "value": "CIRCULAR",
          "options": [
            "CIRCULAR",
            "Radial",
            "Legacy"
          ]
        },
        {
          "type": "section",
          "label": "Radial HUD Style"
        },
        {
          "type": "cycle",
          "label": "Radial layout",
          "key": "cooldowns.circularVertical",
          "value": false,
          "options": [
            "Vertical",
            "Horizontal"
          ]
        },
        {
          "type": "intSlider",
          "label": "Item-to-ring padding",
          "key": "cooldowns.circularItemPadding",
          "value": 7,
          "min": 4.0,
          "max": 12.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Progress ring thickness",
          "key": "cooldowns.circularRingThickness",
          "value": 3,
          "min": 2.0,
          "max": 6.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Space between cooldowns",
          "key": "cooldowns.circularSpacing",
          "value": 6,
          "min": 2.0,
          "max": 16.0,
          "step": 1
        },
        {
          "type": "slider",
          "label": "Inactive ring brightness",
          "key": "cooldowns.circularTrackOpacity",
          "value": 0.35,
          "min": 0.1,
          "max": 1.0,
          "step": 0.05
        },
        {
          "type": "toggle",
          "label": "Show radial item names",
          "key": "cooldowns.circularShowNames",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Show radial time remaining",
          "key": "cooldowns.circularShowTime",
          "value": true
        },
        {
          "type": "cycle",
          "label": "Radial text position",
          "options": []
        },
        {
          "type": "toggle",
          "label": "Compact display",
          "key": "cooldowns.compactMode",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show ready items",
          "key": "cooldowns.showReadyItems",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show item slot cooldown overlays",
          "key": "cooldowns.itemSlotOverlays",
          "value": false
        },
        {
          "type": "slider",
          "label": "Cooldown HUD scale",
          "key": "cooldowns.scale",
          "value": 1.0,
          "min": 0.6,
          "max": 2.0,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Cooldown HUD opacity",
          "key": "cooldowns.backgroundOpacity",
          "value": 0.55,
          "min": 0.0,
          "max": 1.0,
          "step": 0.05
        },
        {
          "type": "cycle",
          "label": "Maximum visible rows",
          "key": "cooldowns.maxRows",
          "value": 10,
          "options": []
        },
        {
          "type": "action",
          "label": "Refresh cooldown data"
        }
      ],
      "sourceMethod": "buildCooldowns"
    },
    {
      "id": "COOLDOWN_CUSTOMIZATION",
      "page": "COOLDOWNS",
      "title": "Cooldown Customization",
      "subtitle": "Item order, sounds, and alerts",
      "icon": "cooldowns_notifications_card.png",
      "count": 4,
      "rows": [
        {
          "type": "section",
          "label": "Item Order & Sounds"
        },
        {
          "type": "toggle",
          "label": "Play cooldown completion sounds",
          "key": "cooldowns.completionSounds",
          "value": false
        },
        {
          "type": "addButton",
          "label": "Customize detected items"
        },
        {
          "type": "section",
          "label": "Completion Notifications"
        },
        {
          "type": "toggle",
          "label": "Chat cooldown notifications",
          "key": "cooldowns.chatCompletionNotifications",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Title cooldown notifications",
          "key": "cooldowns.titleCompletionNotifications",
          "value": false
        }
      ],
      "sourceMethod": "buildCooldowns"
    },
    {
      "id": "COORDINATES_HUD",
      "page": "COORDINATES",
      "title": "Coordinates HUD",
      "subtitle": "HUD and standalone coordinates",
      "icon": "coordinates_hud_card.png",
      "count": 7,
      "rows": [
        {
          "type": "section",
          "label": "Coordinates HUD"
        },
        {
          "type": "cycle",
          "label": "Display location",
          "optionMap": {
            "1": "Standalone",
            "2": "Off"
          },
          "defaultOption": "HUD",
          "key": "coordinates.displayMode",
          "value": 2,
          "options": [
            "Standalone",
            "Off",
            "HUD"
          ]
        },
        {
          "type": "toggle",
          "label": "Show Coordinates HUD title",
          "key": "coordinates.showTitle",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Display XYZ coordinates",
          "key": "coordinates.showXyz",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Display biome",
          "key": "coordinates.showBiome",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Display facing direction",
          "key": "coordinates.showFacing",
          "value": true
        },
        {
          "type": "slider",
          "label": "Coordinates HUD scale",
          "key": "coordinates.scale",
          "value": 1.0,
          "min": 0.6,
          "max": 2.0,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Coordinates HUD opacity",
          "key": "coordinates.backgroundOpacity",
          "value": 0.55,
          "min": 0.0,
          "max": 1.0,
          "step": 0.05
        },
        {
          "type": "section",
          "label": "Standalone Coordinates"
        },
        {
          "type": "toggle",
          "label": "Show standalone XYZ",
          "key": "coordinates.standaloneXyz",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Show standalone X coordinate",
          "key": "coordinates.standaloneX",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show standalone Y coordinate",
          "key": "coordinates.standaloneY",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show standalone Z coordinate",
          "key": "coordinates.standaloneZ",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show standalone biome",
          "key": "coordinates.standaloneBiome",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show standalone facing direction",
          "key": "coordinates.standaloneFacing",
          "value": true
        }
      ],
      "sourceMethod": "buildCoordinates"
    },
    {
      "id": "NETWORK_HUD",
      "page": "NETWORK",
      "title": "Network HUD",
      "subtitle": "Network performance diagnostics",
      "icon": "network_hud_card.png",
      "count": 16,
      "rows": [
        {
          "type": "cycle",
          "label": "Display location",
          "optionMap": {
            "1": "Standalone",
            "2": "Off"
          },
          "defaultOption": "HUD",
          "key": "networkDiagnostics.displayMode",
          "value": 0,
          "options": [
            "Standalone",
            "Off",
            "HUD"
          ]
        },
        {
          "type": "toggle",
          "label": "Show Network HUD title",
          "key": "networkDiagnostics.showTitle",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show frames per second",
          "key": "networkDiagnostics.showFps",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show server ping",
          "key": "networkDiagnostics.showPing",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show frame latency",
          "key": "networkDiagnostics.showFrameTime",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show server TPS",
          "key": "networkDiagnostics.showTps",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show estimated server MSPT",
          "key": "networkDiagnostics.showMspt",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show TPS source and confidence",
          "key": "networkDiagnostics.showTpsDetails",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show connection quality",
          "key": "networkDiagnostics.showQuality",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show ping min / average / max",
          "key": "networkDiagnostics.showPingStats",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show ping jitter",
          "key": "networkDiagnostics.showJitter",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show packet receive / send rates",
          "key": "networkDiagnostics.showPacketRates",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show connection uptime",
          "key": "networkDiagnostics.showUptime",
          "value": true
        },
        {
          "type": "slider",
          "label": "Network HUD scale",
          "key": "networkDiagnostics.scale",
          "value": 1.0,
          "min": 0.6,
          "max": 2.0,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Network HUD opacity",
          "key": "networkDiagnostics.backgroundOpacity",
          "value": 0.55,
          "min": 0.0,
          "max": 1.0,
          "step": 0.05
        },
        {
          "type": "section",
          "label": "Ping Threshold Colors"
        },
        {
          "type": "intSlider",
          "label": "Good ping maximum",
          "key": "networkDiagnostics.pingGoodThreshold",
          "value": 50,
          "min": 0.0,
          "max": 300.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Warning ping maximum",
          "key": "networkDiagnostics.pingWarningThreshold",
          "value": 100,
          "min": 1.0,
          "max": 500.0,
          "step": 1
        },
        {
          "type": "section",
          "label": "FPS Threshold Colors"
        },
        {
          "type": "intSlider",
          "label": "Good FPS minimum",
          "key": "networkDiagnostics.fpsGoodThreshold",
          "value": 60,
          "min": 1.0,
          "max": 360.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Warning FPS minimum",
          "key": "networkDiagnostics.fpsWarningThreshold",
          "value": 30,
          "min": 1.0,
          "max": 240.0,
          "step": 1
        },
        {
          "type": "section",
          "label": "TPS Threshold Colors"
        },
        {
          "type": "section",
          "label": "Responsive Data"
        }
      ],
      "sourceMethod": "buildNetwork"
    },
    {
      "id": "NETWORK_THRESHOLDS",
      "page": "NETWORK",
      "title": "Network Customization",
      "subtitle": "Customize ping, FPS, and TPS colors",
      "icon": "network_threshold_colors_card.png",
      "count": 15,
      "rows": [
        {
          "type": "section",
          "label": "Ping Threshold Colors"
        },
        {
          "type": "intSlider",
          "label": "Good ping maximum",
          "key": "networkDiagnostics.pingGoodThreshold",
          "value": 50,
          "min": 0.0,
          "max": 300.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Warning ping maximum",
          "key": "networkDiagnostics.pingWarningThreshold",
          "value": 100,
          "min": 1.0,
          "max": 500.0,
          "step": 1
        },
        {
          "type": "section",
          "label": "FPS Threshold Colors"
        },
        {
          "type": "intSlider",
          "label": "Good FPS minimum",
          "key": "networkDiagnostics.fpsGoodThreshold",
          "value": 60,
          "min": 1.0,
          "max": 360.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Warning FPS minimum",
          "key": "networkDiagnostics.fpsWarningThreshold",
          "value": 30,
          "min": 1.0,
          "max": 240.0,
          "step": 1
        },
        {
          "type": "section",
          "label": "TPS Threshold Colors"
        }
      ],
      "sourceMethod": "buildNetworkThresholds"
    },
    {
      "id": "REALM_VOTES",
      "page": "VOTES",
      "title": "Realm Votes",
      "subtitle": "Realm votes and data sources",
      "icon": "vote_card.png",
      "count": 6,
      "rows": [
        {
          "type": "section",
          "label": "Realm Vote HUD"
        },
        {
          "type": "toggle",
          "label": "Show Realm Votes HUD",
          "key": "votes.enabled",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show current realm",
          "key": "votes.showCurrentRealm",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show pinata status",
          "key": "votes.showPinataStatus",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show stale realm data",
          "key": "votes.showStaleData",
          "value": true
        },
        {
          "type": "slider",
          "label": "Votes HUD scale",
          "key": "votes.scale",
          "value": 1.0,
          "min": 0.6,
          "max": 2.0,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Votes HUD opacity",
          "key": "votes.backgroundOpacity",
          "value": 0.55,
          "min": 0.0,
          "max": 1.0,
          "step": 0.05
        },
        {
          "type": "section",
          "label": "Data Source"
        }
      ],
      "sourceMethod": "buildVotes"
    },
    {
      "id": "PINATA_INDICATORS",
      "page": "PINATA_TOOLS",
      "title": "Pinata Entity Indicators",
      "subtitle": "Indicators and completion titles",
      "icon": "pinata_card.png",
      "count": 9,
      "rows": [
        {
          "type": "section",
          "label": "Pinata Entity Indicators"
        },
        {
          "type": "toggle",
          "label": "Enable Pinata Tools",
          "key": "pinataTools.enabled",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Hide players during Pinata events",
          "key": "pinataTools.hidePlayersDuringEvents",
          "value": false
        },
        {
          "type": "cycle",
          "label": "Entity indicator style",
          "optionMap": {
            "0": "Bubble",
            "1": "Hitbox"
          },
          "defaultOption": "Bubble + hitbox",
          "key": "pinataTools.indicatorStyle",
          "value": 2,
          "options": [
            "Bubble",
            "Hitbox",
            "Bubble + hitbox"
          ]
        },
        {
          "type": "slider",
          "label": "Indicator opacity",
          "key": "pinataTools.indicatorOpacity",
          "value": 0.65,
          "min": 0.1,
          "max": 1.0,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Indicator padding",
          "key": "pinataTools.indicatorPadding",
          "value": 0.18,
          "min": 0.0,
          "max": 1.0,
          "step": 0.05
        },
        {
          "type": "intSlider",
          "label": "Llama detection distance",
          "key": "pinataTools.detectionDistance",
          "value": 48,
          "min": 8.0,
          "max": 160.0,
          "step": 1
        },
        {
          "type": "toggle",
          "label": "Show distance above detected llamas",
          "key": "pinataTools.showDistanceLabels",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show completion title",
          "key": "pinataTools.completionTitle",
          "value": true
        },
        {
          "type": "intSlider",
          "label": "Completion title duration",
          "key": "pinataTools.completionTitleSeconds",
          "value": 8,
          "min": 3.0,
          "max": 20.0,
          "step": 1
        },
        {
          "type": "section",
          "label": "Voucher Tracking"
        },
        {
          "type": "toggle",
          "label": "Show live event voucher count",
          "key": "pinataTools.showLiveVoucherCount",
          "value": true
        },
        {
          "type": "addButton",
          "label": "Open voucher HUD editor"
        },
        {
          "type": "section",
          "label": "Confirmed Hit Marker"
        },
        {
          "type": "toggle",
          "label": "Play sound when a voucher is received",
          "key": "pinataTools.hitMarkerEnabled",
          "value": true
        },
        {
          "type": "addButton",
          "label": "🔊"
        },
        {
          "type": "slider",
          "label": "Hit marker volume",
          "key": "pinataTools.hitMarkerVolume",
          "value": 0.8,
          "min": 0.0,
          "max": 1.0,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Hit marker pitch",
          "key": "pinataTools.hitMarkerPitch",
          "value": 1.25,
          "min": 0.5,
          "max": 2.0,
          "step": 0.05
        }
      ],
      "sourceMethod": "buildPinataTools"
    },
    {
      "id": "VOUCHER_TRACKING",
      "page": "PINATA_TOOLS",
      "title": "Voucher Tracking",
      "subtitle": "Track live event vouchers",
      "icon": "voucher_card.png",
      "count": 2,
      "rows": [
        {
          "type": "section",
          "label": "Voucher Tracking"
        },
        {
          "type": "toggle",
          "label": "Show live event voucher count",
          "key": "pinataTools.showLiveVoucherCount",
          "value": true
        },
        {
          "type": "addButton",
          "label": "Open voucher HUD editor"
        }
      ],
      "sourceMethod": "buildPinataTools"
    },
    {
      "id": "PINATA_CUSTOMIZATIONS",
      "page": "PINATA_TOOLS",
      "title": "Pinata Customizations",
      "subtitle": "Customize confirmed hit markers",
      "icon": "cooldowns_notifications_card.png",
      "count": 4,
      "rows": [
        {
          "type": "section",
          "label": "Confirmed Hit Marker"
        },
        {
          "type": "toggle",
          "label": "Play sound when a voucher is received",
          "key": "pinataTools.hitMarkerEnabled",
          "value": true
        },
        {
          "type": "addButton",
          "label": "🔊"
        },
        {
          "type": "slider",
          "label": "Hit marker volume",
          "key": "pinataTools.hitMarkerVolume",
          "value": 0.8,
          "min": 0.0,
          "max": 1.0,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Hit marker pitch",
          "key": "pinataTools.hitMarkerPitch",
          "value": 1.25,
          "min": 0.5,
          "max": 2.0,
          "step": 0.05
        }
      ],
      "sourceMethod": "buildPinataCustomizations"
    },
    {
      "id": "NEARBY_ITEMS",
      "page": "NEARBY_ITEMS",
      "title": "Nearby Items",
      "subtitle": "Detect and display nearby items",
      "icon": "nearby_items_card.png",
      "count": 8,
      "rows": [
        {
          "type": "section",
          "label": "Nearby Item HUD"
        },
        {
          "type": "toggle",
          "label": "Show Nearby Items HUD",
          "key": "nearbyItems.enabled",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Icons only",
          "key": "nearbyItems.iconsOnly",
          "value": true
        },
        {
          "type": "slider",
          "label": "Nearby HUD scale",
          "key": "nearbyItems.scale",
          "value": 1.0,
          "min": 0.6,
          "max": 2.0,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Nearby HUD opacity",
          "key": "nearbyItems.backgroundOpacity",
          "value": 0.55,
          "min": 0.0,
          "max": 1.0,
          "step": 0.05
        },
        {
          "type": "cycle",
          "label": "Detection radius",
          "key": "nearbyItems.radius",
          "value": 16.0,
          "options": [
            " blocks"
          ]
        },
        {
          "type": "cycle",
          "label": "Maximum visible items",
          "key": "nearbyItems.maxRows",
          "value": 8,
          "options": []
        },
        {
          "type": "cycle",
          "label": "Items to display",
          "key": "nearbyItems.showAllItems",
          "value": true,
          "options": [
            "All nearby",
            "Selected only"
          ]
        },
        {
          "type": "addButton",
          "label": "Manage selected items"
        }
      ],
      "sourceMethod": "buildNearby"
    },
    {
      "id": "RECEIVED_MESSAGES",
      "page": "MESSAGES",
      "title": "Received Messages",
      "subtitle": "Search and manage received messages",
      "icon": "message_card.png",
      "count": 4,
      "rows": [
        {
          "type": "section",
          "label": "Received Messages"
        },
        {
          "type": "action",
          "label": "Clear message log"
        },
        {
          "type": "addButton",
          "label": "Previous"
        },
        {
          "type": "addButton",
          "label": "Next"
        }
      ],
      "sourceMethod": "buildReceivedMessagesCard"
    },
    {
      "id": "MESSAGE_NOTIFICATIONS",
      "page": "MESSAGES",
      "title": "Message Notifications",
      "subtitle": "Customize message notification alerts",
      "icon": "cooldowns_notifications_card.png",
      "count": 8,
      "rows": [
        {
          "type": "section",
          "label": "Message Notifications"
        },
        {
          "type": "toggle",
          "label": "Show private-message toasts",
          "key": "messages.enabled",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show job level-up toasts",
          "key": "messages.jobLevelUpNotifications",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Display received-payment toasts",
          "key": "messages.receivedPaymentNotifications",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Keep message toasts while AFK",
          "key": "messages.holdToastsWhileAfk",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Play notification sound",
          "key": "messages.playSound",
          "value": true
        },
        {
          "type": "addButton",
          "label": "🔊"
        },
        {
          "type": "cycle",
          "label": "Toast duration",
          "key": "messages.toastSeconds",
          "value": 8,
          "options": [
            " seconds"
          ]
        },
        {
          "type": "slider",
          "label": "Toast opacity",
          "key": "messages.backgroundOpacity",
          "value": 0.92,
          "min": 0.25,
          "max": 1.0,
          "step": 0.05
        }
      ],
      "sourceMethod": "buildMessageNotificationsCard"
    },
    {
      "id": "CRATE_CATALOG",
      "page": "CRATE_WATCH",
      "title": "Crate Catalog",
      "subtitle": "Browse the catalog and pull history",
      "icon": "crate_catalog_card.png",
      "count": 3,
      "rows": [
        {
          "type": "section",
          "label": "Catalog and History"
        },
        {
          "type": "action",
          "label": "Open Crate Catalog"
        },
        {
          "type": "action",
          "label": "Open crate pull history"
        },
        {
          "type": "action",
          "label": "My crate history"
        }
      ],
      "sourceMethod": "buildCrateCatalogCard"
    },
    {
      "id": "CRATE_ALERTS",
      "page": "CRATE_WATCH",
      "title": "Crate Alerts",
      "subtitle": "Customize crate pull notifications",
      "icon": "cooldowns_notifications_card.png",
      "count": 5,
      "rows": [
        {
          "type": "section",
          "label": "Crate Pull Notifications"
        },
        {
          "type": "toggle",
          "label": "Show selected crate reward alerts",
          "key": "crateWatch.enabled",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Play crate alert sound",
          "key": "crateWatch.playSound",
          "value": true
        },
        {
          "type": "addButton",
          "label": "🔊"
        },
        {
          "type": "cycle",
          "label": "Crate toast duration",
          "key": "crateWatch.toastSeconds",
          "value": 8,
          "options": [
            " seconds"
          ]
        },
        {
          "type": "slider",
          "label": "Crate toast opacity",
          "key": "crateWatch.backgroundOpacity",
          "value": 0.9,
          "min": 0.25,
          "max": 1.0,
          "step": 0.05
        }
      ],
      "sourceMethod": "buildCrateAlertsCard"
    },
    {
      "id": "CHAT_FILTERS",
      "page": "CHAT_CONTROLS",
      "title": "Chat Filters",
      "subtitle": "Customize chat presentation filters",
      "icon": "chat_filters_card.png",
      "count": 4,
      "rows": [
        {
          "type": "section",
          "label": "Chat Presentation"
        },
        {
          "type": "toggle",
          "label": "Simplify crate reward announcements",
          "key": "chatControls.compactCrateRewards",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Filter repetitive server messages",
          "key": "chatControls.filterServerClutter",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Filter pinata balance messages",
          "key": "chatControls.filterPinataBalanceMessages",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Show crate reward announcements",
          "key": "chatControls.showCrateAnnouncements",
          "value": true
        }
      ],
      "sourceMethod": "buildChatFiltersCard"
    },
    {
      "id": "CHAT_CHANNELS",
      "page": "CHAT_CONTROLS",
      "title": "Chat Channels",
      "subtitle": "Configure channels and channel HUD",
      "icon": "chat_channels_card.png",
      "count": 9,
      "rows": [
        {
          "type": "section",
          "label": "Chat Channels"
        },
        {
          "type": "toggle",
          "label": "Show Chat Channels HUD",
          "key": "chatControls.channelHudEnabled",
          "value": false
        },
        {
          "type": "cycle",
          "label": "Channel preset",
          "key": "chatControls.channelPreset",
          "value": "ALL",
          "options": []
        },
        {
          "type": "toggle",
          "label": "Display public chat",
          "key": "chatControls.showPublic",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Display marry chat",
          "key": "chatControls.showMarry",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Display party chat",
          "key": "chatControls.showParty",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Use custom channel sprite tags",
          "key": "chatControls.customChannelTags",
          "value": true
        },
        {
          "type": "slider",
          "label": "Chat Channels HUD scale",
          "key": "chatControls.hudScale",
          "value": 1.0,
          "min": 0.6,
          "max": 2.0,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Chat Channels HUD opacity",
          "key": "chatControls.hudOpacity",
          "value": 0.55,
          "min": 0.0,
          "max": 1.0,
          "step": 0.05
        }
      ],
      "sourceMethod": "buildChatChannelsCard"
    },
    {
      "id": "AD_PROFILES",
      "page": "ADVERTISEMENTS",
      "title": "Ad Profiles",
      "subtitle": "Configure advertisement profiles",
      "icon": "ad_profiles_card.png",
      "count": 5,
      "rows": [
        {
          "type": "section",
          "label": "Advertisement Profiles"
        },
        {
          "type": "cycle",
          "label": "Selected advertisement profile",
          "key": "advertisements.selectedProfile",
          "value": null,
          "options": [
            " / "
          ]
        },
        {
          "type": "action",
          "label": "Clear mistaken-send cooldown"
        }
      ],
      "sourceMethod": "buildAdProfilesCard"
    },
    {
      "id": "AD_OPTIONS",
      "page": "ADVERTISEMENTS",
      "title": "Ad Options",
      "subtitle": "Configure the advertisement HUD",
      "icon": "options_card.png",
      "count": 3,
      "rows": [
        {
          "type": "section",
          "label": "Advertisement HUD"
        },
        {
          "type": "toggle",
          "label": "Show Advertisement HUD",
          "key": "advertisements.hudEnabled",
          "value": true
        },
        {
          "type": "slider",
          "label": "Advertisement HUD scale",
          "key": "advertisements.scale",
          "value": 1.0,
          "min": 0.6,
          "max": 2.0,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Advertisement HUD opacity",
          "key": "advertisements.backgroundOpacity",
          "value": 0.55,
          "min": 0.0,
          "max": 1.0,
          "step": 0.05
        }
      ],
      "sourceMethod": "buildAdOptionsCard"
    },
    {
      "id": "RENTAL_SETUP",
      "page": "RENTALS",
      "title": "Rental Setup",
      "subtitle": "Create and configure new rentals",
      "icon": "rental_setup_card.png",
      "count": 8,
      "rows": [
        {
          "type": "section",
          "label": "New Rental"
        },
        {
          "type": "cycle",
          "label": "Billing period",
          "options": []
        },
        {
          "type": "action",
          "label": "Capture held item as rental"
        },
        {
          "type": "action",
          "label": "Add typed-name rental"
        }
      ],
      "sourceMethod": "buildRentalSetupCard"
    },
    {
      "id": "RENTAL_OVERVIEW",
      "page": "RENTALS",
      "title": "Rental Overview",
      "subtitle": "Review and manage saved rentals",
      "icon": "options_card.png",
      "count": 4,
      "rows": [
        {
          "type": "section",
          "label": "Rental Overview"
        },
        {
          "type": "addButton",
          "label": "Open live rental overview"
        },
        {
          "type": "section",
          "label": "Bulk Rental Controls"
        },
        {
          "type": "action",
          "label": "Pause all rentals"
        },
        {
          "type": "action",
          "label": "Resume all rentals"
        },
        {
          "type": "action",
          "label": "Delete all rentals"
        }
      ],
      "sourceMethod": "buildRentalOverviewCard"
    },
    {
      "id": "AH_FILTERS",
      "page": "MISCELLANEOUS",
      "title": "AH Filters",
      "subtitle": "Customize Auction House filters",
      "icon": "auction_house_card.png",
      "count": 1,
      "rows": [
        {
          "type": "section",
          "label": "Auction House"
        },
        {
          "type": "toggle",
          "label": "Hide Auction House GUI Sorting Filter",
          "key": "miscellaneous.hideAuctionHouseSortingFilter",
          "value": false
        }
      ],
      "sourceMethod": "buildAhFiltersCard"
    },
    {
      "id": "AUTO_COMMANDS",
      "page": "MISCELLANEOUS",
      "title": "Auto Commands",
      "subtitle": "Configure automatic flight and feed",
      "icon": "misc_auto_commands_card.png",
      "count": 3,
      "rows": [
        {
          "type": "section",
          "label": "Automatic Flight"
        },
        {
          "type": "toggle",
          "label": "Enable fly after loading a realm",
          "key": "miscellaneous.autoFly",
          "value": false
        },
        {
          "type": "section",
          "label": "Automatic Feed"
        },
        {
          "type": "toggle",
          "label": "Automatically run /feed",
          "key": "miscellaneous.autoFeed",
          "value": false
        },
        {
          "type": "intSlider",
          "label": "Missing hunger bars before /feed",
          "key": "miscellaneous.autoFeedMissingBars",
          "value": 3,
          "min": 1.0,
          "max": 10.0,
          "step": 1
        }
      ],
      "sourceMethod": "buildAutoCommandsCard"
    },
    {
      "id": "PETAL_TRACKING",
      "page": "MISCELLANEOUS",
      "title": "Petal Tracking",
      "subtitle": "Track Blossom Petals by realm",
      "icon": "misc_petal_tracking_card.png",
      "count": 2,
      "rows": [
        {
          "type": "section",
          "label": "Blossom Petal Tracking"
        },
        {
          "type": "toggle",
          "label": "Track per-realm Blossom Petals",
          "key": "miscellaneous.blossomPetalTracking",
          "value": true
        },
        {
          "type": "action",
          "label": "Open Blossom Petal overview"
        }
      ],
      "sourceMethod": "buildPetalTrackingCard"
    },
    {
      "id": "REDSTONE_LIMITS",
      "page": "MISCELLANEOUS",
      "title": "Redstone Limits",
      "subtitle": "Display redstone component limits",
      "icon": "misc_redstone_limits_card.png",
      "count": 4,
      "rows": [
        {
          "type": "section",
          "label": "Redstone Component Limits"
        },
        {
          "type": "toggle",
          "label": "Show redstone limits HUD",
          "key": "miscellaneous.redstoneLimitHudEnabled",
          "value": false
        },
        {
          "type": "cycle",
          "label": "Redstone limits HUD style",
          "key": "miscellaneous.redstoneHudIconsOnly",
          "value": false,
          "options": [
            "Compact icons",
            "Detailed rows"
          ]
        },
        {
          "type": "cycle",
          "label": "Compact redstone layout",
          "key": "miscellaneous.redstoneHudCompactVertical",
          "value": true,
          "options": [
            "Vertical",
            "Horizontal"
          ]
        },
        {
          "type": "action",
          "label": "Open redstone limits overview"
        }
      ],
      "sourceMethod": "buildRedstoneLimitsCard"
    },
    {
      "id": "MINING_MODE",
      "page": "MISCELLANEOUS",
      "title": "Mining Mode",
      "subtitle": "Switch optimized Overworld and Nether mining visuals",
      "icon": "mining_mode_card.png",
      "count": 3,
      "rows": [
        {
          "type": "section",
          "label": "Mining Mode"
        },
        {
          "type": "addButton",
          "label": "ⓘ"
        },
        {
          "type": "toggle",
          "label": "Skip resource reload confirmation",
          "key": "miningMode.skipReloadConfirmation",
          "value": null
        },
        {
          "type": "toggle",
          "label": "Disable fire overlay outside Mining Mode",
          "key": "miningMode.disableFireOverlay",
          "value": null
        }
      ],
      "sourceMethod": "buildMiningModeCard"
    },
    {
      "id": "DOUBLE_HOTBAR",
      "page": "DOUBLE_HOTBAR",
      "title": "Double Hotbar",
      "subtitle": "Configure the second hotbar row",
      "icon": "double_hotbar_card.png",
      "count": 5,
      "rows": [
        {
          "type": "section",
          "label": "Double Hotbar"
        },
        {
          "type": "toggle",
          "label": "Enable Double Hotbar",
          "key": "doubleHotbar.enabled",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Show the second row on the HUD",
          "key": "doubleHotbar.showSecondRow",
          "value": true
        },
        {
          "type": "cycle",
          "label": "Displayed inventory row",
          "key": "doubleHotbar.inventoryRow",
          "value": 3,
          "options": [
            "Row "
          ]
        },
        {
          "type": "slider",
          "label": "Background opacity",
          "key": "doubleHotbar.backgroundOpacity",
          "value": 0.85,
          "min": 0.1,
          "max": 1.0,
          "step": 0.05
        },
        {
          "type": "toggle",
          "label": "Highlight the selected column",
          "key": "doubleHotbar.highlightSelectedColumn",
          "value": true
        }
      ],
      "sourceMethod": "buildDoubleHotbarCard"
    },
    {
      "id": "AUTO_SWAP_CONFIG",
      "page": "AUTO_SWAPPER",
      "title": "Auto Swap Config",
      "subtitle": "Configure automatic tool swapping",
      "icon": "auto_swapper_card.png",
      "count": 3,
      "rows": [
        {
          "type": "section",
          "label": "Automatic Tool Swapper"
        },
        {
          "type": "toggle",
          "label": "Switch assigned tools while mining",
          "key": "autoSwapper.enabled",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Search the main inventory for assigned tools",
          "key": "autoSwapper.searchMainInventory",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Restore the previously held item",
          "key": "autoSwapper.restorePreviousItem",
          "value": true
        }
      ],
      "sourceMethod": "buildAutoSwapConfigCard"
    },
    {
      "id": "AUTO_SWAP_OVERVIEW",
      "page": "AUTO_SWAPPER",
      "title": "Auto Swap Overview",
      "subtitle": "Manage tool assignments",
      "icon": "options_card.png",
      "count": 1,
      "rows": [
        {
          "type": "section",
          "label": "Tool Assignments"
        },
        {
          "type": "action",
          "label": "Open tool assignment overview"
        }
      ],
      "sourceMethod": "buildAutoSwapOverviewCard"
    },
    {
      "id": "AUTO_DROP_CONFIG",
      "page": "AUTO_DROPPER",
      "title": "Auto Drop Config",
      "subtitle": "Configure automatic item dropping",
      "icon": "auto_drop_card.png",
      "count": 3,
      "rows": [
        {
          "type": "section",
          "label": "Automatic Dropper"
        },
        {
          "type": "toggle",
          "label": "Drop newly picked-up unselected items",
          "key": "autoDropper.enabled",
          "value": false
        },
        {
          "type": "action",
          "label": "Configure allowed items"
        }
      ],
      "sourceMethod": "buildAutoDropConfigCard"
    },
    {
      "id": "DROP_BEHAVIORS",
      "page": "AUTO_DROPPER",
      "title": "Drop Behaviors",
      "subtitle": "Configure drop behavior and pauses",
      "icon": "options_card.png",
      "count": 8,
      "rows": [
        {
          "type": "section",
          "label": "Drop Behavior"
        },
        {
          "type": "cycle",
          "label": "Drop mode",
          "key": "autoDropper.newlyAcquiredOnly",
          "value": true,
          "options": [
            "New pickups only",
            "Sweep all non-allowed"
          ]
        },
        {
          "type": "intSlider",
          "label": "Burst stacks per tick",
          "key": "autoDropper.maxStacksPerTick",
          "value": 8,
          "min": 1.0,
          "max": 36.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Delay between bursts",
          "key": "autoDropper.delayMs",
          "value": 50,
          "min": 0.0,
          "max": 1000.0,
          "step": 1
        },
        {
          "type": "toggle",
          "label": "Show completed-drop summary",
          "key": "autoDropper.showDropSummary",
          "value": true
        },
        {
          "type": "section",
          "label": "Automatic Pauses"
        },
        {
          "type": "toggle",
          "label": "Pause while a screen is open",
          "key": "autoDropper.pauseWhileScreenOpen",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Pause while sneaking",
          "key": "autoDropper.pauseWhileSneaking",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Pause while targeting a player",
          "key": "autoDropper.pauseWhileTargetingPlayer",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Pause after taking player damage",
          "key": "autoDropper.pauseDuringPlayerCombat",
          "value": true
        }
      ],
      "sourceMethod": "buildDropBehaviorsCard"
    },
    {
      "id": "AUTO_DROP_PROTECTIONS",
      "page": "AUTO_DROPPER",
      "title": "Auto Drop Protections",
      "subtitle": "Protect inventory and hotbar slots",
      "icon": "auto_drop_protections_card.png",
      "count": 3,
      "rows": [
        {
          "type": "section",
          "label": "Protected Inventory"
        },
        {
          "type": "toggle",
          "label": "Process main inventory",
          "key": "autoDropper.includeMainInventory",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Process hotbar",
          "key": "autoDropper.includeHotbar",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Protect selected hotbar slot",
          "key": "autoDropper.protectSelectedSlot",
          "value": true
        }
      ],
      "sourceMethod": "buildAutoDropProtectionsCard"
    },
    {
      "id": "SLOT_FILLING",
      "page": "SLOT_FILLER",
      "title": "Slot Filling",
      "subtitle": "Configure automatic inventory filling",
      "icon": "slot_filler_card.png",
      "count": 3,
      "rows": [
        {
          "type": "section",
          "label": "Inventory Slot Filler"
        },
        {
          "type": "toggle",
          "label": "Enable automatic Slot Filler",
          "key": "slotFiller.enabled",
          "value": false
        },
        {
          "type": "action",
          "label": "Configure and distribute"
        }
      ],
      "sourceMethod": "buildSlotFillingCard"
    },
    {
      "id": "INVENTORY_MANAGEMENT",
      "page": "INVENTORY_MANAGEMENT",
      "title": "Inventory Management",
      "subtitle": "Manage protected inventory slots",
      "icon": "auto_drop_protections_card.png",
      "count": 1,
      "rows": [
        {
          "type": "section",
          "label": "Inventory Management"
        },
        {
          "type": "action",
          "label": "Manage inventory locks"
        }
      ],
      "sourceMethod": "buildInventoryManagementCard"
    },
    {
      "id": "BLOCK_OUTLINE",
      "page": "BLOCK_HIGHLIGHTS",
      "title": "Block Outline",
      "subtitle": "Configure block outlines and colors",
      "icon": "block_outline_card.png",
      "count": 6,
      "rows": [
        {
          "type": "section",
          "label": "Block Outline"
        },
        {
          "type": "toggle",
          "label": "Enable custom block outline",
          "key": "blockHighlights.enabled",
          "value": false
        },
        {
          "type": "section",
          "label": "Outline Color"
        },
        {
          "type": "intSlider",
          "label": "Outline red",
          "key": "blockHighlights.red",
          "value": 85,
          "min": 0.0,
          "max": 255.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Outline green",
          "key": "blockHighlights.green",
          "value": 221,
          "min": 0.0,
          "max": 255.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Outline blue",
          "key": "blockHighlights.blue",
          "value": 238,
          "min": 0.0,
          "max": 255.0,
          "step": 1
        },
        {
          "type": "slider",
          "label": "Outline brightness",
          "key": "blockHighlights.brightness",
          "value": 1.0,
          "min": 0.1,
          "max": 2.0,
          "step": 0.05
        }
      ],
      "sourceMethod": "buildBlockOutlineCard"
    },
    {
      "id": "BLOCK_OVERLAY",
      "page": "BLOCK_HIGHLIGHTS",
      "title": "Block Overlay",
      "subtitle": "Configure block overlays and colors",
      "icon": "block_overlay_card.png",
      "count": 5,
      "rows": [
        {
          "type": "section",
          "label": "Block Overlay"
        },
        {
          "type": "toggle",
          "label": "Enable translucent block overlay",
          "key": "blockHighlights.overlayEnabled",
          "value": false
        },
        {
          "type": "section",
          "label": "Overlay Color"
        },
        {
          "type": "intSlider",
          "label": "Overlay red",
          "key": "blockHighlights.overlayRed",
          "value": 85,
          "min": 0.0,
          "max": 255.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Overlay green",
          "key": "blockHighlights.overlayGreen",
          "value": 221,
          "min": 0.0,
          "max": 255.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Overlay blue",
          "key": "blockHighlights.overlayBlue",
          "value": 238,
          "min": 0.0,
          "max": 255.0,
          "step": 1
        },
        {
          "type": "slider",
          "label": "Overlay opacity",
          "key": "blockHighlights.overlayOpacity",
          "value": 0.25,
          "min": 0.02,
          "max": 0.75,
          "step": 0.05
        }
      ],
      "sourceMethod": "buildBlockOverlayCard"
    },
    {
      "id": "RAINBOW_BLOCK_CONFIG",
      "page": "BLOCK_HIGHLIGHTS",
      "title": "Rainbow Block Config",
      "subtitle": "Configure animated rainbow effects",
      "icon": "rgb_card.png",
      "count": 3,
      "rows": [
        {
          "type": "section",
          "label": "Rainbow Settings"
        },
        {
          "type": "toggle",
          "label": "Animated rainbow outline",
          "key": "blockHighlights.outlineRainbow",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Animated rainbow overlay",
          "key": "blockHighlights.overlayRainbow",
          "value": false
        },
        {
          "type": "slider",
          "label": "Animation speed",
          "key": "blockHighlights.rainbowSpeed",
          "value": 0.15,
          "min": 0.03,
          "max": 0.6,
          "step": 0.05
        }
      ],
      "sourceMethod": "buildRainbowBlockCard"
    },
    {
      "id": "CUSTOM_STAFF_TAGS",
      "page": "CUSTOM_TAGS",
      "title": "Custom Staff Tags",
      "subtitle": "Configure staff tags and visibility",
      "icon": "staff_tags_card.png",
      "count": 8,
      "rows": [
        {
          "type": "section",
          "label": "Staff Visibility"
        },
        {
          "type": "toggle",
          "label": "Enable staff-rank tags",
          "key": "appearance.staffTagsEnabled",
          "value": true
        },
        {
          "type": "cycle",
          "label": "Display staff tags",
          "key": "appearance.staffTagDisplayMode",
          "value": "TAB",
          "options": []
        },
        {
          "type": "toggle",
          "label": "Show staff tags above players",
          "key": "appearance.staffNameTags",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Show Staff Online HUD",
          "key": "appearance.staffHudEnabled",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Staff HUD count-only mode",
          "key": "appearance.staffHudCountOnly",
          "value": false
        },
        {
          "type": "cycle",
          "label": "Maximum staff rows",
          "key": "appearance.staffHudMaxRows",
          "value": 8,
          "options": []
        },
        {
          "type": "slider",
          "label": "Staff HUD scale",
          "key": "appearance.staffHudScale",
          "value": 1.0,
          "min": 0.6,
          "max": 2.0,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Staff HUD opacity",
          "key": "appearance.staffHudOpacity",
          "value": 0.55,
          "min": 0.0,
          "max": 1.0,
          "step": 0.05
        }
      ],
      "sourceMethod": "buildCustomStaffTagsCard"
    },
    {
      "id": "CUSTOM_PLAYER_TAGS",
      "page": "CUSTOM_TAGS",
      "title": "Custom Player Tags",
      "subtitle": "Configure paid and vote rank tags",
      "icon": "paid_vote_ranks_card.png",
      "count": 3,
      "rows": [
        {
          "type": "section",
          "label": "Paid + Vote Rank Tags"
        },
        {
          "type": "toggle",
          "label": "Enable Custom Rank Tags",
          "key": "appearance.paidTagsEnabled",
          "value": true
        },
        {
          "type": "cycle",
          "label": "Display Custom Rank Tags",
          "key": "appearance.paidTagDisplayMode",
          "value": "TAB",
          "options": []
        },
        {
          "type": "toggle",
          "label": "Show custom tags above players",
          "key": "appearance.paidNameTags",
          "value": true
        }
      ],
      "sourceMethod": "buildCustomPlayerTagsCard"
    },
    {
      "id": "CROSSHAIR_SETTINGS",
      "page": "CROSSHAIR",
      "title": "Crosshair Settings",
      "subtitle": "Customize the in-game crosshair",
      "icon": "crosshair_card.png",
      "count": 12,
      "rows": [
        {
          "type": "section",
          "label": "Crosshair Customization"
        },
        {
          "type": "toggle",
          "label": "Enable custom crosshair",
          "key": "crosshair.enabled",
          "value": false
        },
        {
          "type": "cycle",
          "label": "Crosshair style",
          "key": "crosshair.style",
          "value": 0,
          "options": [
            "Dot",
            "T-shape",
            "Cross"
          ]
        },
        {
          "type": "intSlider",
          "label": "Crosshair arm length",
          "key": "crosshair.size",
          "value": 6,
          "min": 2.0,
          "max": 12.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Crosshair center gap",
          "key": "crosshair.gap",
          "value": 3,
          "min": 0.0,
          "max": 8.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Crosshair thickness",
          "key": "crosshair.thickness",
          "value": 1,
          "min": 1.0,
          "max": 4.0,
          "step": 1
        },
        {
          "type": "toggle",
          "label": "Crosshair dark outline",
          "key": "crosshair.outline",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Animated rainbow crosshair",
          "key": "crosshair.rainbow",
          "value": false
        },
        {
          "type": "slider",
          "label": "Crosshair rainbow speed",
          "key": "crosshair.rainbowSpeed",
          "value": 0.18,
          "min": 0.03,
          "max": 0.6,
          "step": 0.05
        },
        {
          "type": "slider",
          "label": "Crosshair opacity",
          "key": "crosshair.opacity",
          "value": 1.0,
          "min": 0.1,
          "max": 1.0,
          "step": 0.05
        },
        {
          "type": "intSlider",
          "label": "Crosshair red",
          "key": "crosshair.red",
          "value": 255,
          "min": 0.0,
          "max": 255.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Crosshair green",
          "key": "crosshair.green",
          "value": 255,
          "min": 0.0,
          "max": 255.0,
          "step": 1
        },
        {
          "type": "intSlider",
          "label": "Crosshair blue",
          "key": "crosshair.blue",
          "value": 255,
          "min": 0.0,
          "max": 255.0,
          "step": 1
        }
      ],
      "sourceMethod": "buildCrosshairSettingsCard"
    },
    {
      "id": "NEXUS_KEYBINDS",
      "page": "KEYBINDS",
      "title": "Nexus Keybinds",
      "subtitle": "Configure Blossom Nexus controls",
      "icon": "keybinds_card.png",
      "count": 13,
      "rows": [
        {
          "type": "section",
          "label": "Blossom Nexus Keybinds"
        },
        {
          "type": "addButton",
          "label": "Open Controls"
        }
      ],
      "sourceMethod": "buildNexusKeybindsCard"
    },
    {
      "id": "HUD_OPTIONS",
      "page": "APPEARANCE",
      "title": "HUD Options",
      "subtitle": "Configure HUD appearance and visibility",
      "icon": "hud_card.png",
      "count": 9,
      "rows": [
        {
          "type": "section",
          "label": "HUD Appearance"
        },
        {
          "type": "cycle",
          "label": "Interface theme",
          "key": "appearance.uiTheme",
          "value": "MODERN",
          "options": [
            "MODERN",
            "Modern",
            "Compact"
          ]
        },
        {
          "type": "toggle",
          "label": "Small Caps titles",
          "key": "appearance.smallCapsTitle",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Segment status alerts",
          "key": "appearance.segmentAlerts",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Pinata event alerts",
          "key": "appearance.pinataAlerts",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Hide HUDs overlapping Pinata boss bars",
          "key": "appearance.autoHideBossbarOverlap",
          "value": true
        },
        {
          "type": "cycle",
          "label": "Claim name display",
          "key": "appearance.claimNameDisplayMode",
          "value": "BOSSBAR",
          "options": [
            "SCOREBOARD",
            "Under scoreboard World",
            "Default bossbar"
          ]
        },
        {
          "type": "section",
          "label": "General HUD Appearance"
        },
        {
          "type": "action",
          "label": "Edit HUD positions"
        },
        {
          "type": "section",
          "label": "HUD Visibility"
        },
        {
          "type": "toggle",
          "label": "Hide Blossom Nexus HUDs while the player list is open",
          "key": "miscellaneous.hideHudsWhilePlayerListOpen",
          "value": false
        }
      ],
      "sourceMethod": "buildHudOptionsCard"
    },
    {
      "id": "VISUAL_ANIMATIONS",
      "page": "APPEARANCE",
      "title": "Visual Animations",
      "subtitle": "Configure visual comfort options",
      "icon": "animation_card.png",
      "count": 7,
      "rows": [
        {
          "type": "section",
          "label": "Visual Comfort"
        },
        {
          "type": "toggle",
          "label": "Steady camera at all times",
          "key": "visualComfort.steadyWalkingCamera",
          "value": null
        },
        {
          "type": "toggle",
          "label": "Hide first-person attack animation",
          "key": "visualComfort.hideAttackAnimation",
          "value": null
        },
        {
          "type": "section",
          "label": "Chat & Item Presentation"
        },
        {
          "type": "toggle",
          "label": "Render Nexus chat emojis",
          "key": "appearance.chatEmojisEnabled",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Suggest emoji codes in chat",
          "key": "appearance.chatEmojiSuggestions",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Enable Nexus custom item tooltips"
        },
        {
          "type": "toggle",
          "label": "Show armor stand in armor tooltips"
        },
        {
          "type": "toggle",
          "label": "Rotate armor stand preview"
        }
      ],
      "sourceMethod": "buildVisualAnimationsCard"
    },
    {
      "id": "NEXUS_BACKGROUNDS",
      "page": "APPEARANCE",
      "title": "Nexus Backgrounds",
      "subtitle": "Configure custom Nexus screens",
      "icon": "images_card.png",
      "count": 2,
      "rows": [
        {
          "type": "section",
          "label": "Custom Screens"
        },
        {
          "type": "toggle",
          "label": "Custom Blossom Nexus Title Screen",
          "key": "appearance.customTitleScreen",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Custom Blossom Nexus Loading Screen",
          "key": "appearance.customLoadingScreen",
          "value": true
        }
      ],
      "sourceMethod": "buildNexusBackgroundsCard"
    },
    {
      "id": "COSMETICS_DATA",
      "page": "DATA",
      "title": "Cosmetics Data",
      "subtitle": "Configure cosmetic data and sharing",
      "icon": "cosmetics_card.png",
      "count": 7,
      "rows": [
        {
          "type": "section",
          "label": "Independent Cosmetics Network"
        },
        {
          "type": "toggle",
          "label": "Enable Nexus Cosmetics Network",
          "key": "cosmetics.networkEnabled",
          "value": false
        },
        {
          "type": "section",
          "label": "Privacy & Sharing"
        },
        {
          "type": "toggle",
          "label": "Share equipped Nexus cosmetics",
          "key": "cosmetics.shareEquippedCosmetics",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Display other players' Nexus cosmetics",
          "key": "cosmetics.displayOtherPlayersCosmetics",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Display Nexus cosmetic event markers",
          "key": "cosmetics.displayEventMarkers",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Allow Nexus cosmetic redemptions",
          "key": "cosmetics.allowRedemptions",
          "value": true
        },
        {
          "type": "section",
          "label": "Rendering"
        },
        {
          "type": "toggle",
          "label": "Display Nexus player particles",
          "key": "cosmetics.displayParticles",
          "value": true
        },
        {
          "type": "toggle",
          "label": "Reduce Nexus cosmetic motion",
          "key": "cosmetics.reducedMotion",
          "value": false
        }
      ],
      "sourceMethod": "buildCosmetics"
    },
    {
      "id": "BALANCE_NAMETAGS",
      "page": "DATA",
      "title": "Balance NameTags",
      "subtitle": "Display opted-in lifetime balances",
      "icon": "lifetime_bal_card.png",
      "count": 1,
      "rows": [
        {
          "type": "section",
          "label": "Lifetime Balance Name Tags"
        },
        {
          "type": "toggle",
          "label": "Display opted-in lifetime balances above players",
          "key": "networkDiagnostics.shareLifetimeBalance",
          "value": false
        }
      ],
      "sourceMethod": "buildBalanceNameTagsCard"
    },
    {
      "id": "NEXUS_PRESENCE",
      "page": "DATA",
      "title": "Nexus Presence",
      "subtitle": "Configure Nexus presence sharing",
      "icon": "network_hud_card.png",
      "count": 2,
      "rows": [
        {
          "type": "section",
          "label": "Blossom Nexus Presence"
        },
        {
          "type": "toggle",
          "label": "Share client presence with Blossom Nexus",
          "key": "networkDiagnostics.shareClientPresence",
          "value": false
        },
        {
          "type": "toggle",
          "label": "Show me as a Nexus user",
          "key": "networkDiagnostics.showAsNexusUser",
          "value": false
        }
      ],
      "sourceMethod": "buildNexusPresenceCard"
    }
  ],
  "defaults": {
    "appearance.gradientStart": -16735489,
    "appearance.gradientMiddle": -16719371,
    "appearance.gradientEnd": -7866881,
    "appearance.uiTheme": "MODERN",
    "appearance.lastSettingsPage": "JOBS",
    "appearance.lastSettingsTabScroll": 0,
    "appearance.customTitleScreen": true,
    "appearance.customLoadingScreen": true,
    "appearance.backgroundOpacity": 0.55,
    "appearance.smallCapsTitle": true,
    "appearance.segmentAlerts": true,
    "appearance.pinataAlerts": true,
    "appearance.autoHideBossbarOverlap": true,
    "appearance.claimNameDisplayMode": "BOSSBAR",
    "appearance.chatEmojisEnabled": true,
    "appearance.chatEmojiSuggestions": true,
    "appearance.staffTagsEnabled": true,
    "appearance.staffTabIcons": true,
    "appearance.staffTagDisplayMode": "TAB",
    "appearance.staffNameTags": true,
    "appearance.paidTagsEnabled": true,
    "appearance.paidTagDisplayMode": "TAB",
    "appearance.paidNameTags": true,
    "appearance.staffHudEnabled": true,
    "appearance.staffHudShowRanks": true,
    "appearance.staffHudCountOnly": false,
    "appearance.staffHudMaxRows": 8,
    "appearance.staffHudX": 220,
    "appearance.staffHudY": 390,
    "appearance.staffHudScale": 1.0,
    "appearance.staffHudOpacity": 0.55,
    "nearbyItems.enabled": true,
    "nearbyItems.x": 8,
    "nearbyItems.y": 8,
    "nearbyItems.radius": 16.0,
    "nearbyItems.maxRows": 8,
    "nearbyItems.scale": 1.0,
    "nearbyItems.backgroundOpacity": 0.55,
    "nearbyItems.iconsOnly": true,
    "nearbyItems.showAllItems": true,
    "cooldowns.enabled": true,
    "cooldowns.x": 8,
    "cooldowns.y": 110,
    "cooldowns.legacyX": 8,
    "cooldowns.legacyY": 110,
    "cooldowns.radialX": 8,
    "cooldowns.radialY": 110,
    "cooldowns.positionMigration": 0,
    "cooldowns.hudMode": "CIRCULAR",
    "cooldowns.maxRows": 10,
    "cooldowns.scale": 1.0,
    "cooldowns.backgroundOpacity": 0.55,
    "cooldowns.compactMode": true,
    "cooldowns.circularVertical": false,
    "cooldowns.circularShowNames": false,
    "cooldowns.circularShowTime": true,
    "cooldowns.circularTextPosition": "BELOW",
    "cooldowns.circularItemPadding": 7,
    "cooldowns.circularRingThickness": 3,
    "cooldowns.circularSpacing": 6,
    "cooldowns.circularTrackOpacity": 0.35,
    "cooldowns.circularProgressColor": -13182475,
    "cooldowns.showReadyItems": true,
    "cooldowns.itemSlotOverlays": false,
    "cooldowns.refreshHours": 6,
    "cooldowns.completionSounds": false,
    "cooldowns.chatCompletionNotifications": false,
    "cooldowns.titleCompletionNotifications": false,
    "economy.enabled": true,
    "economy.capture": true,
    "economy.x": 8,
    "economy.y": 245,
    "economy.scale": 1.0,
    "economy.backgroundOpacity": 0.55,
    "economy.showStopwatch": true,
    "economy.showHeader": true,
    "economy.showLifetime": true,
    "economy.showSession": true,
    "economy.showSegment": true,
    "economy.showSegmentMoney": true,
    "economy.showSegmentXp": true,
    "economy.showSessionMoney": true,
    "economy.showSessionXp": true,
    "economy.persistentRealmSessions": false,
    "economy.showRates": true,
    "economy.autoResetSegment": true,
    "economy.segmentMinutes": 60,
    "economy.animationMs": 1200,
    "economy.persistHistory": true,
    "oreTracker.enabled": true,
    "votes.enabled": true,
    "votes.apiSync": true,
    "votes.x": 220,
    "votes.y": 245,
    "votes.scale": 1.0,
    "votes.backgroundOpacity": 0.55,
    "votes.showCurrentRealm": true,
    "votes.showPinataStatus": true,
    "votes.showStaleData": true,
    "votes.showRefreshCountdown": true,
    "pinataTools.enabled": false,
    "pinataTools.hidePlayersDuringEvents": false,
    "pinataTools.indicatorStyle": 2,
    "pinataTools.indicatorOpacity": 0.65,
    "pinataTools.indicatorPadding": 0.18,
    "pinataTools.detectionDistance": 48,
    "pinataTools.showDistanceLabels": true,
    "pinataTools.showLiveVoucherCount": true,
    "pinataTools.voucherHudX": 402,
    "pinataTools.voucherHudY": 42,
    "pinataTools.voucherHudScale": 1.0,
    "pinataTools.voucherHudOpacity": 0.6,
    "pinataTools.hitMarkerEnabled": true,
    "pinataTools.hitMarkerSound": "minecraft:entity.experience_orb.pickup",
    "pinataTools.hitMarkerVolume": 0.8,
    "pinataTools.hitMarkerPitch": 1.25,
    "pinataTools.completionTitle": true,
    "pinataTools.completionTitleSeconds": 8,
    "messages.enabled": true,
    "messages.jobLevelUpNotifications": true,
    "messages.receivedPaymentNotifications": true,
    "messages.playSound": true,
    "messages.notificationSound": "minecraft:entity.experience_orb.pickup",
    "messages.toastSeconds": 8,
    "messages.maximumHistory": 200,
    "messages.backgroundOpacity": 0.92,
    "messages.holdToastsWhileAfk": true,
    "miscellaneous.hideAuctionHouseSortingFilter": false,
    "miscellaneous.autoFly": false,
    "miscellaneous.autoFeed": false,
    "miscellaneous.autoFeedMissingBars": 3,
    "miscellaneous.blossomPetalTracking": true,
    "miscellaneous.hideHudsWhilePlayerListOpen": false,
    "miscellaneous.redstoneLimitHudEnabled": false,
    "miscellaneous.redstoneRank": "WANDERER",
    "miscellaneous.redstoneHudX": 610,
    "miscellaneous.redstoneHudY": 300,
    "miscellaneous.redstoneHudScale": 1.0,
    "miscellaneous.redstoneHudOpacity": 0.6,
    "miscellaneous.redstoneHudIconsOnly": false,
    "miscellaneous.redstoneHudCompactVertical": true,
    "miningMode.mode": "OFF",
    "doubleHotbar.enabled": false,
    "doubleHotbar.showSecondRow": true,
    "doubleHotbar.inventoryRow": 3,
    "doubleHotbar.backgroundOpacity": 0.85,
    "doubleHotbar.highlightSelectedColumn": true,
    "autoSwapper.enabled": false,
    "autoSwapper.searchMainInventory": true,
    "autoSwapper.restorePreviousItem": true,
    "autoSwapper.inventoryPickerMode": false,
    "autoSwapper.oreSlot": -1,
    "autoSwapper.stoneSlot": -1,
    "autoSwapper.woodSlot": -1,
    "autoSwapper.earthSlot": -1,
    "autoSwapper.plantsSlot": -1,
    "autoSwapper.otherSlot": -1,
    "autoDropper.enabled": false,
    "autoDropper.newlyAcquiredOnly": true,
    "autoDropper.includeMainInventory": true,
    "autoDropper.includeHotbar": true,
    "autoDropper.protectSelectedSlot": true,
    "autoDropper.pauseWhileScreenOpen": true,
    "autoDropper.pauseWhileSneaking": false,
    "autoDropper.pauseWhileTargetingPlayer": true,
    "autoDropper.pauseDuringPlayerCombat": true,
    "autoDropper.delayMs": 50,
    "autoDropper.maxStacksPerTick": 8,
    "autoDropper.showDropSummary": true,
    "slotFiller.enabled": false,
    "slotFiller.fillAllEmptySlots": false,
    "slotFiller.itemId": "",
    "blockHighlights.enabled": false,
    "blockHighlights.overlayEnabled": false,
    "blockHighlights.outlineRainbow": false,
    "blockHighlights.overlayRainbow": false,
    "blockHighlights.red": 85,
    "blockHighlights.green": 221,
    "blockHighlights.blue": 238,
    "blockHighlights.brightness": 1.0,
    "blockHighlights.overlayRed": 85,
    "blockHighlights.overlayGreen": 221,
    "blockHighlights.overlayBlue": 238,
    "blockHighlights.overlayOpacity": 0.25,
    "blockHighlights.rainbowSpeed": 0.15,
    "crateWatch.enabled": false,
    "crateWatch.captureMode": false,
    "crateWatch.playSound": true,
    "crateWatch.notificationSound": "minecraft:ui.toast.challenge_complete",
    "crateWatch.toastSeconds": 8,
    "crateWatch.backgroundOpacity": 0.9,
    "networkDiagnostics.enabled": true,
    "networkDiagnostics.showTitle": true,
    "networkDiagnostics.shareClientPresence": false,
    "networkDiagnostics.showAsNexusUser": false,
    "networkDiagnostics.presenceDefaultMigration": 2,
    "networkDiagnostics.shareLifetimeBalance": false,
    "networkDiagnostics.lifetimeSharedWithBackend": false,
    "networkDiagnostics.displayMode": 0,
    "networkDiagnostics.x": 8,
    "networkDiagnostics.y": 390,
    "networkDiagnostics.scale": 1.0,
    "networkDiagnostics.backgroundOpacity": 0.55,
    "networkDiagnostics.showFps": true,
    "networkDiagnostics.showPing": true,
    "networkDiagnostics.showFrameTime": true,
    "networkDiagnostics.showTps": true,
    "networkDiagnostics.showMspt": true,
    "networkDiagnostics.showTpsDetails": true,
    "networkDiagnostics.showQuality": true,
    "networkDiagnostics.showPingStats": true,
    "networkDiagnostics.showJitter": true,
    "networkDiagnostics.showPacketRates": true,
    "networkDiagnostics.showUptime": true,
    "networkDiagnostics.standalonePing": false,
    "networkDiagnostics.standalonePingX": 350,
    "networkDiagnostics.standalonePingY": 455,
    "networkDiagnostics.standalonePingScale": 1.0,
    "networkDiagnostics.standalonePingOpacity": 0.7,
    "networkDiagnostics.standaloneTps": false,
    "networkDiagnostics.standaloneTpsX": 285,
    "networkDiagnostics.standaloneTpsY": 455,
    "networkDiagnostics.standaloneTpsScale": 1.0,
    "networkDiagnostics.standaloneTpsOpacity": 0.7,
    "networkDiagnostics.standaloneFps": false,
    "networkDiagnostics.standaloneFpsX": 220,
    "networkDiagnostics.standaloneFpsY": 455,
    "networkDiagnostics.standaloneFpsScale": 1.0,
    "networkDiagnostics.standaloneFpsOpacity": 0.7,
    "networkDiagnostics.pingGoodThreshold": 50,
    "networkDiagnostics.pingWarningThreshold": 100,
    "networkDiagnostics.pingGoodColor": -11141291,
    "networkDiagnostics.pingWarningColor": -22016,
    "networkDiagnostics.pingPoorColor": -43691,
    "networkDiagnostics.fpsGoodThreshold": 60,
    "networkDiagnostics.fpsWarningThreshold": 30,
    "networkDiagnostics.fpsGoodColor": -11141291,
    "networkDiagnostics.fpsWarningColor": -22016,
    "networkDiagnostics.fpsPoorColor": -43691,
    "networkDiagnostics.tpsGoodThreshold": 19.0,
    "networkDiagnostics.tpsWarningThreshold": 17.0,
    "networkDiagnostics.tpsGoodColor": -11141291,
    "networkDiagnostics.tpsWarningColor": -22016,
    "networkDiagnostics.tpsPoorColor": -43691,
    "crosshair.enabled": false,
    "crosshair.rainbow": false,
    "crosshair.style": 0,
    "crosshair.size": 6,
    "crosshair.gap": 3,
    "crosshair.thickness": 1,
    "crosshair.red": 255,
    "crosshair.green": 255,
    "crosshair.blue": 255,
    "crosshair.opacity": 1.0,
    "crosshair.rainbowSpeed": 0.18,
    "crosshair.outline": true,
    "coordinates.enabled": false,
    "coordinates.displayMode": 2,
    "coordinates.showTitle": true,
    "coordinates.showXyz": true,
    "coordinates.showBiome": true,
    "coordinates.showFacing": true,
    "coordinates.x": 8,
    "coordinates.y": 455,
    "coordinates.scale": 1.0,
    "coordinates.backgroundOpacity": 0.55,
    "coordinates.standaloneXyz": false,
    "coordinates.standaloneXyzX": 8,
    "coordinates.standaloneXyzY": 505,
    "coordinates.standaloneXyzScale": 1.0,
    "coordinates.standaloneXyzOpacity": 0.7,
    "coordinates.standaloneAxisMigration": 0,
    "coordinates.standaloneX": true,
    "coordinates.standaloneY": true,
    "coordinates.standaloneZ": true,
    "coordinates.standaloneXX": 8,
    "coordinates.standaloneXY": 505,
    "coordinates.standaloneYX": 66,
    "coordinates.standaloneYY": 505,
    "coordinates.standaloneZX": 124,
    "coordinates.standaloneZY": 505,
    "coordinates.standaloneBiome": true,
    "coordinates.standaloneBiomeX": 182,
    "coordinates.standaloneBiomeY": 505,
    "coordinates.standaloneFacing": true,
    "coordinates.standaloneFacingX": 276,
    "coordinates.standaloneFacingY": 505,
    "chatControls.compactCrateRewards": true,
    "chatControls.filterServerClutter": false,
    "chatControls.filterPinataBalanceMessages": false,
    "chatControls.showCrateAnnouncements": true,
    "chatControls.channelHudEnabled": false,
    "chatControls.channelPreset": "ALL",
    "chatControls.showPublic": true,
    "chatControls.showMarry": true,
    "chatControls.showParty": true,
    "chatControls.customChannelTags": true,
    "chatControls.hudX": 390,
    "chatControls.hudY": 8,
    "chatControls.hudScale": 1.0,
    "chatControls.hudOpacity": 0.55,
    "advertisements.hudEnabled": true,
    "advertisements.x": 390,
    "advertisements.y": 82,
    "advertisements.scale": 1.0,
    "advertisements.backgroundOpacity": 0.55,
    "advertisements.privateChannelName": "",
    "cosmetics.networkEnabled": false,
    "cosmetics.shareEquippedCosmetics": true,
    "cosmetics.displayOtherPlayersCosmetics": true,
    "cosmetics.displayEventMarkers": true,
    "cosmetics.allowRedemptions": true,
    "cosmetics.displayParticles": true,
    "cosmetics.displayMovementAnimations": true,
    "cosmetics.reducedMotion": false,
    "cosmetics.selectedParticle": "",
    "cosmetics.selectedBackCosmetic": "",
    "cosmetics.selectedHeadCosmetic": "",
    "cosmetics.selectedTorsoCosmetic": "",
    "cosmetics.selectedPantsCosmetic": "",
    "cosmetics.selectedShoesCosmetic": "",
    "cosmetics.selectedNametag": "",
    "cosmetics.selectedPickaxeSkin": "",
    "cosmetics.selectedShovelSkin": "",
    "cosmetics.selectedAxeSkin": "",
    "cosmetics.selectedHoeSkin": "",
    "cosmetics.selectedSwordSkin": "",
    "cosmetics.selectedBowSkin": "",
    "cosmetics.selectedCrossbowSkin": "",
    "cosmetics.selectedFishingRodSkin": "",
    "cosmetics.selectedShieldSkin": "",
    "cosmetics.selectedWalkAnimation": "",
    "cosmetics.selectedEventAnimation": "",
    "cosmetics.lastMenuPage": "WINGS",
    "cosmetics.livePreviewAutoRotate": true,
    "cosmetics.livePreviewYaw": 205.0,
    "cosmetics.livePreviewPitch": 8.0,
    "cosmetics.livePreviewZoom": 1.0
  }
};
