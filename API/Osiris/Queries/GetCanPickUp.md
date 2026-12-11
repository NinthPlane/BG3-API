### Description

Checks whether an item can be picked up and added to an inventory.

### Further Information

This can be controlled by both the item sidebar property “Can Be Picked Up“ or the Osiris call [SetCanPickUp](../Calls/SetCanPickUp.md).

### Full Definitions

`query GetCanPickUp((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_BlockUseOfItem((CHARACTER)_Char,(ITEM)_Item,(INTEGER)_RequestID)
AND
GetCanPickUp(_Item,1)
AND
IsPublicDomain(_Item,0)
THEN
PROC_CRIME_BuyFromTrader_Check(_Char,_Item,_RequestID);
```

### See Also

- [PickupFailed](../Events/PickupFailed.md)
- [Pickup](../Calls/Pickup.md)
- [SetCanPickUp](../Calls/SetCanPickUp.md)
- [AddedTo](../Events/AddedTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetCanPickUp)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetCanPickUp)
- [Source](https://docs.baldursgate3.game/index.php?title=GetCanPickUp)
