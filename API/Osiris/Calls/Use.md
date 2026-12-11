### Description

This makes the defined `_Character` use the `_Item` specified, with the specified `_Event` being returned once it is called.

### Further Information

`_IsInteraction` is for item interaction animations while `_UseItem` is for whether or not the item should actually be used.

I.e., you can have an item interaction animation that just plays an animation (`_IsInteraction` == `1`, `UseItem` == `0`), or one that plays the animation but also gives the same effect as a normal use of the item (`_IsInteraction` == `1`, `UseItem` == `1`). The default if you don't specify either is `IsInteraction` == `0`, `_UseItem` == `1`.

It is advised to use the shorter definition provided below if you are not planning on using the functionalities mentioned above.

### Full Definitions

`call Use((CHARACTER)_Character, (ITEM)_Item, (INTEGER)_UseItem, (INTEGER)_IsInteraction, (STRING)_Event)`

`call Use((CHARACTER)_Character, (ITEM)_Item, (STRING)_Event)`

### Example(s)

```
IF
AddedTo(_Item,_ScoutCaptive, _)
AND
Exists(_Item,1)
AND
IsTagged((ITEM)_Item,_HEALING_POTION,1)
THEN
SetFlag(_GoblinScouts_Event_SavedCaptive,NULL_00000000-0000-0000-0000-000000000000);
Use(_ScoutCaptive,_Item,1,1,"");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Use)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Use)
- [Source](https://docs.baldursgate3.game/index.php?title=Use)
