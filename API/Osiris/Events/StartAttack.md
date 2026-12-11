### Description

Thrown when a game object, `_Attacker` begins an attack against another game object, `_Defender`.

- `_Defender`: The character that was attacked.
- `_AttackOwner`: The character that owns the `_Attacker` (e.g. in case of summons, or in case of gravity changes such as fall damage.
- `_Attacker`: The object that attacked `_Defender`.
- `_StoryActionID`: the story action ID of the attack.

### Full Definitions

`event StartAttack((GUIDSTRING)_Defender, (CHARACTER)_AttackOwner, (GUIDSTRING)_Attacker, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
StartAttack(_, _, _NPC, _StoryActionID)
AND
_NPC != NULL_00000000-0000-0000-0000-000000000000
AND
IsCharacter(_NPC, 1)
THEN
PROC_TryStartNPCAttackAD((CHARACTER)_NPC, _StoryActionID);
```

### See Also

- [StartAttackPosition](StartAttackPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartAttack)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartAttack)
- [Source](https://docs.baldursgate3.game/index.php?title=StartAttack)
