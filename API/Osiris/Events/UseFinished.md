### Description

This Event fires when a character finishes using an item.

E.g. When opening a door, it fires after the door is opened. When looting a container it fires after the loot window is closed. When reading a book, it fires after the readable window is closed.

The event returns what `_Item` was used and what `_Character` did the using, and `_Sucess` returns a 1 if the use was successful or a 0 if it was unsuccessful. E.g. using a door is not successful if the door is locked.

### Full Definitions

`event UseFinished((CHARACTER)_Character, (ITEM)_Item, (INTEGER)_Sucess)`

### Example(s)

```
//Unsuccessful example
IF
UseFinished(_Player,(ITEM)_Tollhouse_Safe1,0)
AND
IsLocked(_Tollhouse_Safe1,1)
AND
DB_GlobalFlag((FLAG)_Tollhouse_LearnedSkeletonSafeCombo)
AND
QRY_OnlyOnce("Tollhouse_UnlockedSkeletonSafe")
THEN
PROC_TryStartAD(_Tollhouse_AD_SaveOpenedWithCombination,_Tollhouse_Safe1);
PROC_ItemUnlockAndOpen(_Tollhouse_Safe1);

//Successful example
IF
UseFinished(_Player, _WeaponsPuzzle_Note, 1)
AND
QRY_OncePerUserAndNearbyPlayers((CHARACTER)_Player,"Monastery_HiddenNoteReaction")
THEN
StartVoiceBark((VOICEBARKRESOURCE)_WeaponsPuzzle_VB_HiddenNoteReaction, _Player);
```

### See Also

- [UseStarted](UseStarted.md)
- [TemplateUseStarted](TemplateUseStarted.md)
- [TemplateUseFinished](TemplateUseFinished.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UseFinished)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UseFinished)
- [Source](https://docs.baldursgate3.game/index.php?title=UseFinished)
