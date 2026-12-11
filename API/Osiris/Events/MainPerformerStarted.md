### Description

Event is triggered when a `_Character` plays an instrument.

### Further Information

- `_Event`
  - Refers to the song spell that is being played.
    - eg: "Bard\_Perform\_MainTheme"

### Full Definitions

`event MainPerformerStarted((CHARACTER)_Character, (STRING)_Event)`

### Example(s)

```
IF
MainPerformerStarted(_BardPlayer,_SpellInfix)
AND
DB_Players(_BardPlayer)
AND
DB_CRIME_MusicalPerformance(_ID,_BardPlayer,_DisturbanceName)
AND
DB_CRIME_MusicalPerformance_Status("PERFORM_POSITIVE",_DisturbanceName,"OnStatusApply")
AND
DB_CRIME_MusicalPerformance_Status("PERFORM_POSITIVE",_NPCJoningDisturbance,"OnMainPerformerStart")
AND
QRY_CRIME_MusicalPerformance_CorrectSpellInfix(_SpellInfix)
AND
DB_QRYRTN_CRIME_MusicalPerformance_CorrectedSpellInfix(_CorrectedSpellInfix)
AND
CrimeGetNewID(_CrimeID)
THEN
DB_CRIME_MusicalPerformanceSpell(_CrimeID,_CorrectedSpellInfix);
DB_CRIME_MusicalPerformance(_CrimeID,_BardPlayer,_NPCJoningDisturbance);
PROC_CharacterRegisterCrime(_BardPlayer,_NPCJoningDisturbance,_BardPlayer,NULL_00000000-0000-0000-0000-000000000000,_CrimeID);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MainPerformerStarted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MainPerformerStarted)
- [Source](https://docs.baldursgate3.game/index.php?title=MainPerformerStarted)
