### Description

This event fires when an **NPC** is selected to perform an O**siris reaction** by the disturbance system.

Parameters:

- `_Character` is the **NPC** performing the reaction.
- `_CrimeRegion` is the **crime region** where the reaction is happening.
- `_CrimeID` is the disturbance’s id.
- `_PriorityName` is the **name** given to the O**siris reaction** in **stats**.
- `_PrimaryDialog` is the dialog specified for the action in **stats**.
- `_Criminal1..4` represents the criminals tallied for the crime.
- `_IsPrimary` indicates whether the reaction is a **primary reaction**, The **primary reaction** is the one performed by the **lead investigator**. Everyone else elected as an investigator performs a **secondary reaction**.

### Further Information

- This event is one of the natural ones to hook into to create custom disturbance reactions.
- If you create a new O**siris reaction** in **stats** by giving it a custom name, you would need to use this call to make functioning script.

### Full Definitions

`event CharacterOnCrimeSensibleActionNotification((CHARACTER)_Character, (STRING)_CrimeRegion, (INTEGER)_CrimeID, (STRING)_PriortiyName, (DIALOGRESOURCE)_PrimaryDialog, (CHARACTER)_Criminal1, (CHARACTER)_Criminal2, (CHARACTER)_Criminal3, (CHARACTER)_Criminal4, (INTEGER)_IsPrimary)`

### Example(s)

```
IF
CharacterOnCrimeSensibleActionNotification(_NPC,_Region,_CrimeID,_PriorityName,_Dialog,_Criminal,_Criminal2,_Criminal3,_Criminal4,1)
AND
DB_DEN_GreetingReaction(_NPC,_)
AND
CrimeGetType(_CrimeID,"DEN_GreetingAD")
THEN
PROC_CharacterDisableCrime(_NPC, "DEN_GreetingAD");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterOnCrimeSensibleActionNotification)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterOnCrimeSensibleActionNotification)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterOnCrimeSensibleActionNotification)
