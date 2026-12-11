### Description

This query adds the `_Evidence` item to the list of evidence of disturbance `_CrimeID`. The query can also accept variables of items such as `_EvidenceTemplate`, `_OriginalOwner`, `_Amount` and `_TotalGoldValue`.

The difference between this and [CrimeAddEvidence](CrimeAddEvidence.md) is that this version of the query is designed for items specifically. Items have value, can be stacked, have owners, etc. This is information that is relevant to the disturbance system in the event we want to use those variables.

### Further Information

Evidence is usually registered alongside the disturbance. However, more can be added later using this database

Evidence is a dynamic collection of items, characters and triggers that can be associated with an individual disturbance. It can be used to check afterwards what the disturbance was about, or to interact with the evidence.

Besides of being added directly with this query, it can be added by the disturbance system when disturbances get merged. It can also be:

- transferred, e.g. from a thief to the rightful owner
- dropped, e.g. from a thief when no one is nearby that can take possession
- valued, e.g. to calculate the fine
- counted and enumerated
- checked for the presence of a particular entity
- searched in the inventory of a set of characters

### Full Definitions

`query CrimeAddItemEvidence((INTEGER)_CrimeID, (ITEM)_Evidence, (GUIDSTRING)_EvidenceTemplate, (CHARACTER)_OriginalOwner, (INTEGER)_Amount, (INTEGER)_TotalGoldValue, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_CharacterRegisterCrime_Success((CHARACTER)_Char, "MyDisturbance", _, _, _, _CrimeID)
AND
DB_ExtraEvidenceForCharacterl(_CrimeID, _Evidence, _EvidenceTemplate, _OriginalOwner, _Amount, _Value)
AND
CrimeAddItemEvidence(_CrimeID, _Evidence, _EvidenceTemplate, _OriginalOwner, _Amount, _Value, 1)
THEN
DB_NOOP(1);
```

### See Also

- [CharacterPickpocketSuccess](../Events/CharacterPickpocketSuccess.md)
- [CrimeAddEvidence](CrimeAddEvidence.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeAddItemEvidence)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeAddItemEvidence)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeAddItemEvidence)
