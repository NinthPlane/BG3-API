### Description

Fires when an entity has shared initiative.

This event was specifically created for triggering the tutorial message that explains shared initiative.

### Full Definitions

`event ShareInitiative((GUIDSTRING)_Object)`

### Example(s)

```
IF
ShareInitiative(_Player)
AND
DB_PartyMembers((CHARACTER)_Player)
THEN
PROC_GLO_Tutorials_TrackedTimerStart(_Player, "GLO_Tutorials_SharedInitiativeOverlapPrevention", 2000);

PROC
PROC_GLO_Tutorials_TrackedTimerFinished(_Player, "GLO_Tutorials_SharedInitiativeOverlapPrevention")
AND
IsAnyTutorialShowingFor((CHARACTER)_Player, 0)
THEN
PROC_ShowUnifiedTutorialForPlayer(_Player, (UNIFIEDTUTORIAL)_Shared_Initiative);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ShareInitiative)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ShareInitiative)
- [Source](https://docs.baldursgate3.game/index.php?title=ShareInitiative)
