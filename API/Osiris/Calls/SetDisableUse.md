### Description

Disables any use actions of `_Item`. The item remains interactable apart from that, so it can still be picked up, moved, thrown, attacked, etc.

### Further Information

- This call is reference-counted, so you need to re-enable the usability as many times as you disabled it.
- If you want to make an item completely uninteractable, use `SetCanInteract`

### Full Definitions

`call SetDisableUse((ITEM)_Item, (INTEGER)_Bool)`

### Example(s)

```
IF
UseFinished(_Player, _BaseStem, 1)
AND
NOT DB_BrainquakeActive(1)
THEN
SetDisableUse(_BaseStem, 1);
```

### See Also

- [GetDisableUse](../Queries/GetDisableUse.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetDisableUse)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetDisableUse)
- [Source](https://docs.baldursgate3.game/index.php?title=SetDisableUse)
