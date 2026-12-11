### Description

Thrown when the `_Character` is stabilized during their death saves. (Passes their death save three times)

### Full Definitions

`event DeathSaveStable((CHARACTER)_Character)`

### Example(s)

```
IF
DeathSaveStable(_StabilizedChar)
AND
NOT QRY_Tutorials_Stabilized_IsExcludedMoment()
AND
DB_Players(_Player)
AND
QRY_IsInRange((GUIDSTRING)_Player,(GUIDSTRING)_StabilizedChar, 40.0)
THEN
PROC_ShowUnifiedTutorialForPlayer((CHARACTER)_Player, (UNIFIEDTUTORIAL)_Stabilized);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DeathSaveStable)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DeathSaveStable)
- [Source](https://docs.baldursgate3.game/index.php?title=DeathSaveStable)
