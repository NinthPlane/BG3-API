### Description

This event is fired when an Entity leaves turn based mode.

### Full Definitions

`event LeftForceTurnBased((GUIDSTRING)_Object)`

### Example(s)

```
IF
LeftForceTurnBased(_Player)
AND
DB_GLO_Tutorials_IgnoreFTB((CHARACTER)_Player)
THEN
NOT DB_GLO_Tutorials_IgnoreFTB((CHARACTER)_Player);
```

### See Also

- [ForceTurnBasedMode](../Calls/ForceTurnBasedMode.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LeftForceTurnBased)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LeftForceTurnBased)
- [Source](https://docs.baldursgate3.game/index.php?title=LeftForceTurnBased)
