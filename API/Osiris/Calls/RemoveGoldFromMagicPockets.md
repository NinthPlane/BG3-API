### Description

Remove `_Gold` from magic pockets `_Source` they have access to, and it tries to divide the removed quantity equally if it can. If negative amount is passed in, it adds that much gold.

### Further Information

This includes Camp Chest.

### Full Definitions

`call RemoveGoldFromMagicPockets((GUIDSTRING)_Source, (INTEGER)_Amount)`

### Example(s)

```
PROC
PROC_Restaurant_SplitTheBill(_Player)
THEN
RemoveGoldFromMagicPockets(_Player, 1000);
```

### See Also

- [AddGoldToMagicPockets](AddGoldToMagicPockets.md)
- [GetGoldInMagicPockets](../Queries/GetGoldInMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveGoldFromMagicPockets)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveGoldFromMagicPockets)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveGoldFromMagicPockets)
