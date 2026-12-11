### Description

There is a system where random spells get cast as a side effect of other actions (Wild Magic).

This system is activated through the `TriggerRandomCast` functor in the stats system.

When a random spell cast is attempted, the `RandomCastProcessed` event is thrown.

### Further Information

- Parameters of the event:
  - `_Caster` caster of the spell
  - `StoryActionID` story action id of the random cast. The story action id will be the same for the effect that caused the `RandomCastProcessed` event, and the spell that is cast as a result of the random cast.
  - `_SpellID` name of the spell that is triggered as a result of the random cast
  - `_RollResult` roll result to see if a random cast should happen
  - `_RandomCastDC` DC that `_RollResult` needs to hit in order for a random cast to happen
- To check if a random cast was successful, you check one of these conditions:
  - `_RollResult >= _RandomCastDC`
  - `_SpellID != ""`

### Full Definitions

`event RandomCastProcessed((GUIDSTRING)_Caster, (INTEGER)_StoryActionID, (STRING)_SpellID, (INTEGER)_RollResult, (INTEGER)_RandomCastDC)`

### Example(s)

```
IF
RandomCastProcessed((CHARACTER)_Player, _, _Spell, _, _)
AND
DB_Players(_Player)
THEN
PROC_WildMagic_TryAD(_Player, _Spell);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RandomCastProcessed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RandomCastProcessed)
- [Source](https://docs.baldursgate3.game/index.php?title=RandomCastProcessed)
