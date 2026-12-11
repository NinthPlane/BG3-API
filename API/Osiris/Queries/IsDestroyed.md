### Description

Returns if the `_Item` is destroyed.

**Return Values:**

- `_Destroyed`: 1 if the `_Item` is destroyed, 0 otherwise.

### Further Information

- Fails if `_Item` is NULL or invalid.

### Full Definitions

`query IsDestroyed((ITEM)_Item, [out](INTEGER)_Destroyed)`

### Example(s)

```
...
AND
IsDestroyed(_Checkpoint_AlarmSystem, 0)
THEN
...
```

### See Also

- [DestroyedBy](../Events/DestroyedBy.md)
- [DestroyingBy](../Events/DestroyingBy.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsDestroyed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsDestroyed)
- [Source](https://docs.baldursgate3.game/index.php?title=IsDestroyed)
