### Description

Thrown when a game object, `_Defender` is attacked by another game object `_Attacker`.

- `_Defender`: The character that was attacked.
- `_Attacker`: The object that attacked `_Defender`.
- `_AttackerOwner`: The character that owns the `_Attacker` (e.g. in case of summons, or in case of gravity changes such as fall damage.
- `_DamageType`: Can be one of the following:
  - `"Slashing"`
  - `"Piercing"`
  - `"Bludgeoning"`
  - `"Acid"`
  - `"Thunder"`
  - `"Necrotic"`
  - `"Fire"`
  - `"Lightning"`
  - `"Cold"`
  - `"Psychic"`
  - `"Poison"`
  - `"Radiant"`
  - `"Force"`
  - `""` (an empty string, e.g. when applying a status)
- `_DamageAmount`: The amount of hitpoints lost due to the attack. Can be 0.
- `_DamageCause`: Can be one of the following:
  - `"Surface_Move"`: The `_Defender` moved into or through a harmful surface (poison/fire)
  - `"Surface_Create"`: A harmful surface was created under the `_Defender`. (**WARNING!**: this one currently never triggers, because when the surface gets created the engine does not yet know whether it will have a harmful effect or not.)
  - `"Surface_Status"`: A surface applied a harmful status to the `_Defender`.
  - `"Status_Enter"`: A harmful status was applied to the `_Defender`.
  - `"Status_Tick"`: A harmful status ticked and applied its (negative) effects to the `_Defender`.
  - `"Attack"`: A regular attack or harmful spell was cast on the `_Defender`.
  - `"Offhand"`: The `_Defender` was attacked with an Offhand weapon
    - `"Inventory_Item_Throw"`: the `_Defender` was thrown from the inventory of the character and received damage as a result
  - `"World_Item_Throw"`: the `_Defender` was thrown while it was lying in the world and received damage as a result
  - `"Passive"`: a harmful passive was applied to the `_Defender`.
  - `"Aura"`: an aura caused a (different) harmful status to be applied to the `_Defender`.
  - `"EnvironmentalInfluence"`: a harmful environmental influence was applied to the `_Defender`.
- `_StoryActionID`: the story action ID of the attack.

### Further Information

- Attacking consists of
  - Casting a spell that has any of the following *SpellFlags*: `IsHarmful`
    - Note: All regular attacks are handled as spells internally.
  - Applying a status that has any of the following *StatusPropertyFlag*s: `InitiateCombat`
  - Applying a harmful status through a passive (?)
  - Applying a harmful status through an aura
  - Applying a harmful status through an environmental influence
- `_AttackerOwner` can be the same as `_Attacker`; `_AttackerOwner` will be different in case of summoned characters, or in the case of items.
- If the `_Attacker` is unknown, this event will not be thrown (i.e., `_Attacker` will never be NULL).

### Full Definitions

`event AttackedBy((GUIDSTRING)_Defender, (GUIDSTRING)_AttackerOwner, (GUIDSTRING)_Attacker, (STRING)_DamageType, (INTEGER)_DamageAmount, (STRING)_DamageCause, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
AttackedBy(_Fissure_Boulder, _AttackOwner, _, _DamageType, _, _, _)
AND
DB_Chapel_ValidBoulderDamageTypes(_DamageType)
THEN
PROC_DestroyPillar((CHARACTER)_AttackOwner);
```

### See Also

- [KilledBy](KilledBy.md)
- [MissedBy](MissedBy.md)
- [CriticalHitBy](CriticalHitBy.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AttackedBy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AttackedBy)
- [Source](https://docs.baldursgate3.game/index.php?title=AttackedBy)
