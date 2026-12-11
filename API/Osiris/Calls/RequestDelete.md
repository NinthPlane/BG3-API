### Description

Deletes `_Item` from the game.

### Further Information

`_Item` is permanently removed.

If the `_Item` is a stack of items, the whole stack is removed.

There is no destroy animation or leftover debris like the [Die](Die.md).

### Full Definitions

`call RequestDelete((ITEM)_Item)`

### Example(s)

```
IF
UseStarted(_Character, _InspirationAmulet)
THEN
RequestDelete(_InspirationAmulet);
```

### See Also

- [Die](Die.md)
- [RequestDeleteTemporary](RequestDeleteTemporary.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestDelete)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestDelete)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestDelete)
