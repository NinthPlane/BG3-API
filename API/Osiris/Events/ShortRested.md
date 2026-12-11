### Description

Event is triggered on a `_Character` that has completed a **short rest**.

### Full Definitions

`event ShortRested((CHARACTER)_Character)`

### Example(s)

```
IF
ShortRested(_Player)
AND
DB_END_OptionsFollower_Follower(_Char, _CharacterFlag, _GlobalFlag, _Dialog)
AND
GetFlag(_CharacterFlag, _Player, 1)
AND
NOT DB_Defeated(_Char)
THEN
PROC_CharacterFullRestore(_Char);
```

### See Also

- [SetShortRestAvailable](../Calls/SetShortRestAvailable.md)
- [SetStoryShortRestDisabled](../Calls/SetStoryShortRestDisabled.md)
- [SetStoryShortRestEnabled](../Calls/SetStoryShortRestEnabled.md)
- [ShortRestProcessing](ShortRestProcessing.md)
- [ShortRestCapable](ShortRestCapable.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ShortRested)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ShortRested)
- [Source](https://docs.baldursgate3.game/index.php?title=ShortRested)
