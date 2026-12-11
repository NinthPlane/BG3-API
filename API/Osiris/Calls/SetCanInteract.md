### Description

Makes the item interactable if `_Bool` is **1** and non-interactable if **0**.

### Full Definitions

`call SetCanInteract((ITEM)_Item, (INTEGER)_Bool)`

### Example(s)

```
IF
StatusApplied(_Object, "MASK_ILLUSION", _, _)
AND
IsItem(_Object, 1)
THEN
SetCanInteract((ITEM)_Object, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetCanInteract)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetCanInteract)
- [Source](https://docs.baldursgate3.game/index.php?title=SetCanInteract)
