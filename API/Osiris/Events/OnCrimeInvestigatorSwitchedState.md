### Description

Thrown when an investigator of a disturbance switches to a new investigation/reaction state.

Parameters:

- `_CrimeID`: the disturbance’s ID.
- `_Investigator`: the NPC that is changing states.
- `_OldState`: the state the NPC was in.
- `_ToState`: the state the NPC has entered.

### Further Information

Possible values for the states are:

- **Idle:** Not involved in any disturbance handling.
- **Investigation:** Walking to a disturbance/crime scene.
- **LookingForSuspectsToInterrogate:** Looking for player characters to interrogate.
- **LookingForSuspectsToConfront:** Looking for player characters to react to (perform the primary reaction rather than start the interrogation dialogue).
- **LookingForCriminalsToConfront:** Looking for one of the instigators/criminals of the disturbance to react to.
- **Confronting:** Interrogating or reacting to a suspect or instigator/criminal.

### Full Definitions

`event OnCrimeInvestigatorSwitchedState((INTEGER)_CrimeID, (CHARACTER)_Investigator, (STRING)_FromState, (STRING)_ToState)`

### Example(s)

```
IF
OnCrimeInvestigatorSwitchedState(_CrimeID,_Investigator,_,"Confronting")
AND
CrimeGetLeadInvestigator(_CrimeID,_Investigator)
AND
CrimeIsContinuous(_CrimeID,_Continuous)
THEN
DB_CRIME_LeadConfronting(_CrimeID,_Investigator,_Continuous);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OnCrimeInvestigatorSwitchedState)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OnCrimeInvestigatorSwitchedState)
- [Source](https://docs.baldursgate3.game/index.php?title=OnCrimeInvestigatorSwitchedState)
