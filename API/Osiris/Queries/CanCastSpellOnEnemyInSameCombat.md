### Description

Checks if `_Character` can cast `_SpellID` spell on target `_Target`.

### Full Definitions

`query CanCastSpellOnEnemyInSameCombat((CHARACTER)_Character, (STRING)_SpellID, [out](CHARACTER)_Target)`

### Example(s)

```
QRY
QRY_GLO_Tutorials_CanCastAnySneakAttack((CHARACTER)_Player)
AND
DB_GLO_Tutorials_SneakAttackSpells(_SneakAttackSpell)
AND
CanCastSpellOnEnemyInSameCombat((CHARACTER)_Player, _SneakAttackSpell, _ValidTarget) 
AND
_ValidTarget != NULL_00000000-0000-0000-0000-000000000000
THEN
DB_NOOP(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanCastSpellOnEnemyInSameCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanCastSpellOnEnemyInSameCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=CanCastSpellOnEnemyInSameCombat)
