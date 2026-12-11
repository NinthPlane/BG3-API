### Description

Triggered by the engine on predefined set of various events defined in UUID table TutorialEvents.

### Further Information

Script can’t otherwise observe such events as they are either too custom and thus don’t justify having a dedicated Osiris event (many UI events, RPG ruleset events, etc., example tutorial events: Movement\_Depleted, UserAction\_DisplayWorldTooltips) or too expensive (example tutorial event: UserAction\_CameraMove) and thus should be disabled as soon as possible after being processed using [DisableTutorialEvent](../Calls/DisableTutorialEvent.md).

All tutorial events are enabled by default.

Currently almost each tutorial event is disabled right after being caught for the first time.

Resetting tutorials in the game menu re-enables all tutorial events.

There’s a special script in place which currently:

- prevents events from being triggered in Character Creation.
- disables a sets of events which are designed to be irrelevant for later Acts of the game as soon as possible. If not disabled they would spam otherwise.

### Full Definitions

`event TutorialEvent((CHARACTER)_Entity, (TUTORIALEVENT)_Event)`

### Example(s)

```
//hides the tutorial about World Tooltips once the user opens the World Tooltips features (aka item highlights).
IF
TutorialEvent(_Player, (TUTORIALEVENT)_UserAction_DisplayWorldTooltips)
THEN
HideTutorial(_Player, (UNIFIEDTUTORIAL)_World_Tooltips);
```

### See Also

- [EnableTutorialEvent](../Calls/EnableTutorialEvent.md)
- [DisableTutorialEvent](../Calls/DisableTutorialEvent.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TutorialEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TutorialEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=TutorialEvent)
