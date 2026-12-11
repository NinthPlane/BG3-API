### Description

Thrown when a character is killed by another game object.

### Further Information

`_AttackerOwner` can be the same as `_Attacker`. `_AttackOwner` will be different in case of summoned characters, or in case of items.

If the attacker is unknown, this event will not be thrown (i.e. `_Attacker` will never be NULL).

### Full Definitions

`event KilledBy((CHARACTER)_Defender, (GUIDSTRING)_AttackOwner, (GUIDSTRING)_Attacker, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
KilledBy(_Surgeon, _Killer, _, _)
AND
DB_PartyMembers(_Killer)
AND
NOT_AchievementBlocked(1)
THEN
PROC_Achievements_Unlock("BG3_Quest34");
```

### See Also

- [AttackedBy](AttackedBy.md)
- [MissedBy](MissedBy.md)
- [CriticalHitBy](CriticalHitBy.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+KilledBy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=KilledBy)
- [Source](https://docs.baldursgate3.game/index.php?title=KilledBy)
