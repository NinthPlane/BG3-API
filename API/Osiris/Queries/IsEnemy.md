### Description

Returns whether `_Character` is an enemy of `_OtherCharacter`.

### Full Definitions

`query IsEnemy((CHARACTER)_Character, (CHARACTER)_OtherCharacter, [out](INTEGER)_Bool)`

### Example(s)

```
IF
AttackedBy(_Rat, _Player, _, _, _, _, _)
AND
NOT DB_GlobalFlag((FLAG)_LastJusticiar_State_Hostile)
AND
DB_SHA_LastJusticiar_UltimatumRats((CHARACTER)_Rat, _)
AND
IsEnemy((CHARACTER)_Rat, (CHARACTER)_Player, 0)
THEN
PROC_GlobalSetFlagAndCache((FLAG)_LastJusticiar_State_Hostile);
```

### See Also

- [IsAlly](IsAlly.md)
- [IsNeutral](IsNeutral.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsEnemy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsEnemy)
- [Source](https://docs.baldursgate3.game/index.php?title=IsEnemy)
