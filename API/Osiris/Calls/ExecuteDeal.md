### Description

This API must only be called in response to [HappyWithDeal](../Events/HappyWithDeal.md), with the `_Character` parameter from that event as `_Character` parameter here. If `_Deal` is **1**, the proposed trade goes through, otherwise it is rejected.

`_AttitudeDiff` is used for showing how the trade offer affected the NPC's attitude in the interface. However, it does ***not*** update the attitude of the NPC (use [AddAttitudeTowardsPlayer](AddAttitudeTowardsPlayer.md) for that).

### Full Definitions

`call ExecuteDeal((CHARACTER)_Character, (INTEGER)_Deal, (INTEGER)_AttitudeDiff)`

### See Also

- [HappyWithDeal](../Events/HappyWithDeal.md)
- [AddAttitudeTowardsPlayer](AddAttitudeTowardsPlayer.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ExecuteDeal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ExecuteDeal)
- [Source](https://docs.baldursgate3.game/index.php?title=ExecuteDeal)
