### Description

This event is sent when a user closes a tutorial of type `General` (as defined in any UnifiedTutorials UUID table). These tutorials also known as popups with a confirm button.

### Further Information

Mainly used for chained tutorial messages, that is a tutorial message following another tutorial message. Note that due to the fact that we only get this on closing of `General` tutorials, it is only possible to create these types of tutorial chains/sequences:

`General`→`General`

`General`→`SideNotif`

In order to show the next tutorial message to the same user you need to get any of that user’s currently owned characters first.

### Full Definitions

`event TutorialClosed((INTEGER)_UserId, (GUIDSTRING)_EntryId)`

### Example(s)

```
IF
TutorialClosed(_UserId, _TutorialId)
AND
DB_GLO_Tutorials_TutorialChains_Optional_ShowingTo((INTEGER)_UserId,(UNIFIEDTUTORIAL)_TutorialId)
AND
DB_GLO_Tutorials_TutorialChains_Optional((UNIFIEDTUTORIAL)_TutorialId, _SubsequentTutorial)
AND
DB_Players(_Player)
AND
GetReservedUserID(_Player, _UserId)
AND
QRY_GLO_Tutorials_ShouldShowOptionalTutorial((CHARACTER)_Player,(UNIFIEDTUTORIAL)_SubsequentTutorial)
THEN
PROC_ShowUnifiedTutorialForPlayer(_Player, _SubsequentTutorial);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TutorialClosed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TutorialClosed)
- [Source](https://docs.baldursgate3.game/index.php?title=TutorialClosed)
