### Description

Event thrown when a `_Proxy` from a `_Target` receives an attack from `_Attacker`.

- `_Proxy`: the physics object attached to the `_Target`.
- `_Target`: the item or character that has the `_Proxy` that receives the attack.
- `_AttackerOwner`: owner of the attacker. It can be the same character as `_Attacker` or can be different. For example, a summon will be displayed as an `_Attacker`, but the owner will be its summoner, but if a character attacks the proxy by themselve, it will be the same.
- `_Attacker`: the direct attacker.
- `_StoryActionID`: the ID of the action.

### Full Definitions

`event HitProxy((GUIDSTRING)_Proxy, (GUIDSTRING)_Target, (GUIDSTRING)_AttackerOwner, (GUIDSTRING)_Attacker, (INTEGER)_StoryActionID)`

### See Also

- [GetHitProxyOwner](../Queries/GetHitProxyOwner.md)
- [IsHitProxy](../Queries/IsHitProxy.md)
- [IsHitProxyOwner](../Queries/IsHitProxyOwner.md)
- [AttachHitProxy](../Calls/AttachHitProxy.md)
- [DetachHitProxy](../Calls/DetachHitProxy.md)
- [DetachAllHitProxies](../Calls/DetachAllHitProxies.md)
- [IterateHitProxies](../Calls/IterateHitProxies.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HitProxy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HitProxy)
- [Source](https://docs.baldursgate3.game/index.php?title=HitProxy)
