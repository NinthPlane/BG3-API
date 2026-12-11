### Description

Sent when an NPC finishes a confrontation.

Parameters:

- `_CrimeID`: the disturbance/crime’s ID
- `_Investigator`: the NPC that performed the confrontation action
- `_WasLead`: `1` if `_Investigator` was the lead investigator, `0` if not.
- `_Criminal1` .. `_Criminal4`: the criminals that were confronted. This can be a subset of all criminals of the disturbance/crime. Some can be `NULL`.

### Further Information

A confrontation ends when script calls [CrimeConfrontationDone](../Calls/CrimeConfrontationDone.md) from Osiris, or `ConfrontationDone` from Anubis. Starting a confrontation stops any timeouts for a disturbance/crime, and unless you end the confrontation explicitly, the NPC will stay stuck in the confrontation state forever (since we cannot predict how long the dialog or other reaction will take).

When a lead finishes the confrontation for a non-continuous disturbance/crime, it will resolve successfully.

### Full Definitions

`event OnCrimeConfrontationDone((INTEGER)_CrimeID, (CHARACTER)_Investigator, (INTEGER)_WasLead, (CHARACTER)_Criminal1, (CHARACTER)_Criminal2, (CHARACTER)_Criminal3, (CHARACTER)_Criminal4)`

### Example(s)

```
IF
OnCrimeConfrontationDone(_CrimeID, _LeadInvestigator, 1, _Criminal1, _Criminal2, _Criminal3, _Criminal4)
AND
CrimeGetType(_CrimeID, _Type)
AND
QRY_CRIME_IsCrimeFamilyMember(_Type, "MoveForbiddenItem")
THEN
PROC_TryCreatePickUpEvidenceCrime(_CrimeID, "PickUpEvidence", _LeadInvestigator);
```

### See Also

- [CrimeConfrontationDone](../Calls/CrimeConfrontationDone.md)
- [OnCrimeResolved](OnCrimeResolved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OnCrimeConfrontationDone)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OnCrimeConfrontationDone)
- [Source](https://docs.baldursgate3.game/index.php?title=OnCrimeConfrontationDone)
