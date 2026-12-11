### Description

Thrown when a character misses an attack from another character.

### Further Information

`_AttackerOwner` can be the same character as `_Attacker`. `_AttackOwner` will be different in the case of summoned characters.

### Full Definitions

`event MissedBy((CHARACTER)_Defender, (CHARACTER)_AttackOwner, (CHARACTER)_Attacker, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
MissedBy(_Hag, _ThrowOwner, _Thrower, _Id)
AND
DB_HagQuestGrenade_ThrowId(_Id)
THEN
PROC_QuestGrenadeThrownAtHag(_Id, _Thrower);
```

### See Also

- [KilledBy](KilledBy.md)
- [AttackedBy](AttackedBy.md)
- [CriticalHitBy](CriticalHitBy.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MissedBy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MissedBy)
- [Source](https://docs.baldursgate3.game/index.php?title=MissedBy)
