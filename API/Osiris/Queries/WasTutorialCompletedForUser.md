### Description

Checks whether the player has already finished the tutorial level.

### Further Information

Check the truthiness of the record in player’s profile created via call [CompleteTutorialForUser](../Calls/CompleteTutorialForUser.md).

### Full Definitions

`query WasTutorialCompletedForUser((INTEGER)_UserID, [out](INTEGER)_Bool)`

### Example(s)

```
//automatic reset of tutorials if you've finished the Tutorial level
PROC
PROC_TUT_CharacterCreation_ShowTutorialForUser((INTEGER)_UserID)
AND
QRY_TUT_CharacterCreation_GetUserDummy(_UserID)
AND
DB_QRYRTN_TUT_CharacterCreation_GetUserDummy(_CCDummy)
AND
WasTutorialCompletedForUser(_UserID, _TutCompleted)
THEN
DB_ResetTutorialsRequest(_UserID, _TutCompleted); //cache and wait for character creation level to be loaded
IF
DB_CurrentLevel(_Level)
AND
IsCharacterCreationLevel(_Level,1) //are we in character creation now?
AND
DB_ResetTutorialsRequest(_UserID, _TutCompleted)
THEN
NOT DB_ResetTutorialsRequest(_UserID, _TutCompleted);
ResetTutorialsRequest(_UserID, _TutCompleted);
```

### See Also

- [ResetTutorialsRequest](../Calls/ResetTutorialsRequest.md)
- [CompleteTutorialForUser](../Calls/CompleteTutorialForUser.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+WasTutorialCompletedForUser)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=WasTutorialCompletedForUser)
- [Source](https://docs.baldursgate3.game/index.php?title=WasTutorialCompletedForUser)
