### Description

Arrives whenever the player tries to **loot** a dead body.

`_RequestID` is an integer identifier of the request. This number increases with every request.

Looting is the default action performed on dead bodies. Actions such as pickpocketing do not trigger this event.

### Further Information

This is primarily used by a script pipeline that allows certain actions to be blocked or intercepted for the purpose of custom reactions.

### Full Definitions

`event RequestCanLoot((CHARACTER)_Looter, (CHARACTER)_Target)`

### See Also

- [RequestCanLockpick](RequestCanLockpick.md)
- [RequestCanUse](RequestCanUse.md)
- [RequestCanMove](RequestCanMove.md)
- [RequestCanPickup](RequestCanPickup.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestCanLoot)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestCanLoot)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestCanLoot)
