### Description

Thrown when a character receives a critical hit from an attack by another character.

### Further Information

`_AttackerOwner` can be the same character as `_Attacker`. `_AttackOwner` will be different in the case of summoned characters.

### Full Definitions

`event CriticalHitBy((CHARACTER)_Defender, (CHARACTER)_AttackOwner, (CHARACTER)_Attacker, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
CriticalHitBy(_Hag, _, _Player, _Id)
AND
DB_Players(_Player)
THEN
PROC_TryStartAD(_AD, _Player);
```

### See Also

- [KilledBy](KilledBy.md)
- [AttackedBy](AttackedBy.md)
- [MissedBy](MissedBy.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CriticalHitBy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CriticalHitBy)
- [Source](https://docs.baldursgate3.game/index.php?title=CriticalHitBy)
