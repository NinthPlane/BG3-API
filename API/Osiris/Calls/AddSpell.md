### Description

Adds a specific spell or skill to a character.

Parameters:

- `_Character`: character that will get the spell.
- `_Skill`: name of the spell or skill.
- `_ShowNotification` (optional): shows a UI notification of the spell being added to the character if they are part of the party. Set by default to 1.
- `_AddContainerSpell` (optional): if `_Skill` is a container spell, all the spells part of this container will also be added to the character. Set by default to 1.

### Further Information

Spells can be found in the stats editor under `"ModName"/SpellData/"SpellType"` and new ones can be created. Do not forget to add the type of spell at the start of the name, if you have the spell `Scream` in the `Shout` category you have to call it with `Shout_Scream`, with `_` in between.

**Note**: Even if the call has the spell word in it, spells are not only magical actions, but other things like shove, jump, and attacking with a weapon.

### Full Definitions

`call AddSpell((CHARACTER)_Character, (STRING)_Spell, (INTEGER)_ShowNotification, (INTEGER)_AddContainerSpells)`

`call AddSpell((CHARACTER)_Character, (STRING)_Spell, (INTEGER)_ShowNotification)`

`call AddSpell((CHARACTER)_Character, (STRING)_Spell)`

### Example(s)

```
IF
FlagSet(_Event_UnlockVampireBite, _, _)
THEN
AddSpell(_Player_Astarion, "Target_VampireBite", 0, 0);
```

### See Also

- [UseSpell](UseSpell.md)
- [RemoveSpell](RemoveSpell.md)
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

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddSpell)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddSpell)
- [Source](https://docs.baldursgate3.game/index.php?title=AddSpell)
