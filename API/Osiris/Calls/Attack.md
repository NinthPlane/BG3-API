### Description

Causes `_Character` to attack `_Target`.

If `_AlwaysHit` is set to 1, then the attack will be guaranteed to hit. Set to 0 to have it not be guaranteed.

### Full Definitions

`call Attack((CHARACTER)_Character, (GUIDSTRING)_Target, (INTEGER)_AlwaysHit)`

`call Attack((CHARACTER)_Character, (GUIDSTRING)_Target)`

### Example(s)

```
IF
EntityEvent((CHARACTER)_Character, "DruidAttack_KillGoblin")
AND
NOT DB_Dead(_CapturedGoblin)
AND
NOT DB_GlobalFlag(_CapturedGoblin_State_Released)
THEN
Attack(_Character, _CapturedGoblin, 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Attack)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Attack)
- [Source](https://docs.baldursgate3.game/index.php?title=Attack)
