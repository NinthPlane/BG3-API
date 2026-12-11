### Description

Marks this user’s profile as having finished the tutorial level.

### Further Information

This is a manual set and can be done at any moment depending on design intent.

This record is used on subsequent new games. If this user hasn’t finished the tutorial we reset all tutorial messages. If they have, they get asked if they want them reset.

### Full Definitions

`call CompleteTutorialForUser((INTEGER)_UserID)`

### Example(s)

```
PROC
PROC_TUT_Helm_EndTutorial()
AND
DB_Players(_Player)
AND
GetReservedUserID(_Player,_User)
THEN
CompleteTutorialForUser(_User);
```

### See Also

- [WasTutorialCompletedForUser](../Queries/WasTutorialCompletedForUser.md)
- [ResetTutorialsRequest](ResetTutorialsRequest.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CompleteTutorialForUser)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CompleteTutorialForUser)
- [Source](https://docs.baldursgate3.game/index.php?title=CompleteTutorialForUser)
