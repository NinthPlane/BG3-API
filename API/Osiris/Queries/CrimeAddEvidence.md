### Description

This query adds the `_Evidence` object to the list of evidence of disturbance `_CrimeID`.

### Further Information

Evidence is usually registered alongside the disturbance.

Evidence is a dynamic collection of items, characters and triggers that can be associated with an individual disturbance. It can be used to check afterwards what the disturbance was about, or to interact with the evidence.

Besides of being added directly with this query, it can be added by the disturbance system when disturbances get merged. It can also be:

- transferred, e.g. from a thief to the rightful owner
- dropped, e.g. from a thief when no one is nearby that can take possession
- valued, e.g. to calculate the fine
- counted and enumerated
- checked for the presence of a particular entity
- searched in the inventory of a set of characters

### Full Definitions

`query CrimeAddEvidence((INTEGER)_CrimeID, (GUIDSTRING)_Evidence, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_CharacterRegisterCrime_Success((CHARACTER)_Char, "MyDisturbance", _, _, _, _CrimeID)
AND
DB_ExtraEvidenceForCharacter(_Char, _Evidence)
AND
CrimeAddCriminal(_CrimeID, _Evidence, 1)
THEN
DB_NOOP(1);
```

### See Also

- [CharacterPickpocketSuccess](../Events/CharacterPickpocketSuccess.md)
- [CrimeAddItemEvidence](CrimeAddItemEvidence.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeAddEvidence)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeAddEvidence)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeAddEvidence)
