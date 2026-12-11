### Description

This event fires when an entity enters Turn based mode.

### Full Definitions

`event EnteredForceTurnBased((GUIDSTRING)_Object)`

### Example(s)

```
IF
EnteredForceTurnBased(_Player)
AND
DB_Players((CHARACTER)_Player)
AND
NOT DB_GLO_Tutorials_IgnoreFTB((CHARACTER)_Player)
THEN
PROC_ShowUnifiedTutorialForPlayer((CHARACTER)_Player, (UNIFIEDTUTORIAL)_Turn_Based_Mode);
```

### See Also

- [ForceTurnBasedMode](../Calls/ForceTurnBasedMode.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EnteredForceTurnBased)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EnteredForceTurnBased)
- [Source](https://docs.baldursgate3.game/index.php?title=EnteredForceTurnBased)
