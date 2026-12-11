### Description

This call is used to indicate that the `_Character` participating in the disturbance `_CrimeID` has completed its reaction.

### Further Information

- Most generic disturbance reactions provided in our existing system will call this without requiring you to do so.
- If you create **custom Osiris reactions**, it is very important to include this call at the end of your character’s Osiris reaction, otherwise the reaction will never end.

### Full Definitions

`call CrimeConfrontationDone((INTEGER)_CrimeID, (CHARACTER)_Interrogator)`

### Example(s)

```
IF
CharacterOnCrimeSensibleActionNotification(_Hag, _, _CrimeID, "CRIME_OsirisHagReaction", _, _, _, _, _, _)
AND
CrimeGetType(_CrimeID,_CrimeType)
AND
NOT QRY_HAG_DenCrimeExempt(_CrimeType)
THEN
PROC_CrimeTryForceStopDialog((CHARACTER)_Hag);
NOT DB_HagTrader_LeaveSpeed("Walk");
DB_HagTrader_LeaveSpeed("Run");
PROC_TryStartAD((DIALOGRESOURCE)_HagTrader_AD_Flee, (CHARACTER)_Hag);
PROC_CharacterDisableAllCrimes(_Hag);
PROC_GlobalSetFlagAndCache((FLAG)_HagTrader_State_LeaveDen); // flagType: Global
CrimeConfrontationDone(_CrimeID, _Hag);
PROC_HagTrader_TransferShop();
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeConfrontationDone)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeConfrontationDone)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeConfrontationDone)
