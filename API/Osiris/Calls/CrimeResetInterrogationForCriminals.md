### Description

Code records that a criminal has already been interrogated during the investigation of a particular disturbance/crime, to prevent them from getting accosted more than once. This call can be used to reset the “has been interrogated” state.

Parameters:

- `_CrimeID`: the disturbance/crime’s ID
- `_Criminal1` .. `_Criminal4`: the criminals for which to reset the “has been interrogated” state.

### Full Definitions

`call CrimeResetInterrogationForCriminals((INTEGER)_CrimeID, (GUIDSTRING)_Criminal1, (GUIDSTRING)_Criminal2, (GUIDSTRING)_Criminal3, (GUIDSTRING)_Criminal4)`

### Example(s)

```
IF
CharacterMoveToAndTalkFailed(_Arrester,_,"GEB_InterrogationMove", _)
AND
DB_InterrogationRequested(_RegionID,_ID,_Arrester,_Criminal,_Criminal2,_Criminal3,_Criminal4,_Dialog)
...
THEN
CrimeResetInterrogationForCriminals(_ID,_Criminal,_Criminal2,_Criminal3,_Criminal4);
```

### See Also

- [OnCrimeResetInterrogationForCriminal](../Events/OnCrimeResetInterrogationForCriminal.md)
- [CrimeInvestigatorEnterInterrogationState](../Queries/CrimeInvestigatorEnterInterrogationState.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeResetInterrogationForCriminals)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeResetInterrogationForCriminals)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeResetInterrogationForCriminals)
