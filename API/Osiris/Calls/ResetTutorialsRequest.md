### Description

Sets all tutorial messages as not shown on this player’s profile. Depending on the second parameter it either does it automatically (= silently) or it pops a dialog window where it asks the player whether they want all their tutorials reset or not.

### Further Information

`_AskPlayer` is effectively a bool. 0 = don’t ask, 1 = ask.

### Full Definitions

`call ResetTutorialsRequest((INTEGER)_UserID, (INTEGER)_AskPlayer)`

### Example(s)

```
IF
DB_CurrentLevel(_Level)
AND
IsCharacterCreationLevel(_Level,1)
AND
DB_ResetTutorialsRequest(_UserID, _TutCompleted)
THEN
NOT DB_ResetTutorialsRequest(_UserID, _TutCompleted);
ResetTutorialsRequest(_UserID, _TutCompleted);
```

### See Also

- [CompleteTutorialForUser](CompleteTutorialForUser.md)
- [WasTutorialCompletedForUser](../Queries/WasTutorialCompletedForUser.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ResetTutorialsRequest)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ResetTutorialsRequest)
- [Source](https://docs.baldursgate3.game/index.php?title=ResetTutorialsRequest)
