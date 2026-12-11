### Description

Returns whether the `_Entity`’s *CanFight* property is set to True. Entities with the *CanFight* property set to True can get turns in a combat's initiative order.

### Further Information

The *CanFight* property should not be confused with the *CanJoinCombat* property. An object with *CanJoinCombat* and *CanFight* both set to False won't join combat or ever behave in a turn-based manner. For example, if such an object is set on fire by a character in a fight, their Burning status will tick in real-time. An object, in the same scenario, with *CanJoinCombat* set to True but *CanFight* set to False won't get a turn order but will have their Burning status tick at the end of a round. An object with *CanJoinCombat* and *CanFight* both set to True will enter the initiative order.

- Behaviour for *CanJoinCombat* False but *CanFight* True is undefined and should not be used.

### Full Definitions

`query CanFight((GUIDSTRING)_Entity, [out](INTEGER)_Bool)`

### Example(s)

```
QRY
QRY_LOW_CazadorsPalace_RitualRoom_IsSpawnThatCanFight((CHARACTER)_NPC)
AND
DB_LOW_CazadorsPalace_RitualRoom_Spawns(_NPC, _, _, _)
AND
CanFight(_NPC, 1)
THEN
DB_NOOP(1);
```

### See Also

- [SetCanFight](../Calls/SetCanFight.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanFight)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanFight)
- [Source](https://docs.baldursgate3.game/index.php?title=CanFight)
