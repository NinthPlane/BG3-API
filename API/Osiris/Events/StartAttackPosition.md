### Description

Thrown when a game object, `_Attacker`begins an attack against another game object, `_Defender` and is much like [StartAttack](StartAttack.md), however it also returns the position of the attack.

- `_X, _Y and _Z`: The X, Y and Z values of the position of where the attack started,
- `_Defender`: The character that was attacked.
- `_AttackOwner`: The character that owns the `_Attacker` (e.g. in case of summons, or in case of gravity changes such as fall damage.
- `_Attacker`: The object that attacked `_Defender`.
- `_StoryActionID`: the story action ID of the attack.

### Full Definitions

`event StartAttackPosition((REAL)_X, (REAL)_Y, (REAL)_Z, (CHARACTER)_AttackOwner, (GUIDSTRING)_Attacker, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
StartAttackPosition(_, _, _, _, _NPC, _StoryActionID)
AND
_NPC != NULL_00000000-0000-0000-0000-000000000000
AND
IsCharacter(_NPC, 1)
THEN
PROC_TryStartNPCAttackAD((CHARACTER)_NPC, _StoryActionID);
```

### See Also

- [StartAttack](StartAttack.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartAttackPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartAttackPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=StartAttackPosition)
