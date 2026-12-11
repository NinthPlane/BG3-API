### Description

Removes a spell or skill from a character.

Parameters:

- `_Character`: character that will get the spell.
- `_Skill`: name of the spell.
- `_RemoveContainerSpells` (optional): if `_Spell` is a container spell, all the spells part of this container will also be removed from the character. Set by default to 1.

### Further Information

Spells can be found in the stats editor under `"ModName"/SpellData/"SpellType"` and new ones can be created. Do not forget to add the type of spell at the start of the name, if you have the spell `Scream` in the `Shout` category you have to call it with `Shout_Scream`, with `_` in between.

**Note**: Even if the call has the spell word in it, spells are not only magical actions, but other things like shove, jump, and attacking with a weapon.

### Full Definitions

`call RemoveSpell((CHARACTER)_Character, (STRING)_Spell, (INTEGER)_RemoveContainerSpells)`

`call RemoveSpell((CHARACTER)_Character, (STRING)_Spell)`

### Example(s)

```
IF
FlagCleared((FLAG)_State_GivenSlayerForm, _, _)
AND
DB_ORI_DarkUrge((CHARACTER)_DarkUrge)
AND
HasSpell(_DarkUrge, "Shout_DarkUrge_Slayer", 1)
THEN
RemoveSpell(_DarkUrge, "Shout_DarkUrge_Slayer", 1);
```

### See Also

- [UseSpell](UseSpell.md)
- [AddSpell](AddSpell.md)
- [UseSpellAtPosition](UseSpellAtPosition.md)
- [CastedSpell](../Events/CastedSpell.md)
- [CastSpell](../Events/CastSpell.md)
- [CastSpellFailed](../Events/CastSpellFailed.md)
- [LearnedSpell](../Events/LearnedSpell.md)
- [StartedPreviewingSpell](../Events/StartedPreviewingSpell.md)
- [UsingSpell](../Events/UsingSpell.md)
- [UsingSpellAtPosition](../Events/UsingSpellAtPosition.md)
- [UsingSpellInTrigger](../Events/UsingSpellInTrigger.md)
- [UsingSpellOnTarget](../Events/UsingSpellOnTarget.md)
- [CanLearnSpell](../Queries/CanLearnSpell.md)
- [CanShowSpellForCharacter](../Queries/CanShowSpellForCharacter.md)
- [GetSpellFromSet](../Queries/GetSpellFromSet.md)
- [HasSpell](../Queries/HasSpell.md)
- [IsSpellActive](../Queries/IsSpellActive.md)
- [SpellHasSpellFlag](../Queries/SpellHasSpellFlag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveSpell)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveSpell)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveSpell)
