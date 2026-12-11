### Description

Attach the `_ProxyObject` to `_ParentObject`, in the `_Attachment` slot. If not filled, `_Attachment` will be `""` by default.

### Further Information

- To understand how HitProxies work, read [REAC] HitProxies .
- `_Attachment` can be one of the following or an empty string:
  - Torso
  - Head
  - Tail
  - Front
  - Back
  - Left
  - Right
  - LeftArm
  - RightArm
  - LeftLeg
  - RightLeg
  - LeftFrontLeg
  - RightFrontLeg
  - LeftBackleg
  - RightBackLeg
  - LeftWing
  - RightWing

### Full Definitions

`call AttachHitProxy((GUIDSTRING)_ParentObject, (GUIDSTRING)_ProxyObject, (STRING)_Attachment)`

`call AttachHitProxy((GUIDSTRING)_ParentObject, (GUIDSTRING)_ProxyObject)`

### Example(s)

```
PROC
PROC_Combat_Dragon_TryAttachProxy((CHARACTER)_ProxyOwner, (CHARACTER)_Proxy)
AND
IsHitProxy(_Proxy, 0)
THEN
AttachHitProxy(_ProxyOwner,_Proxy);
```

### See Also

- [HitProxy](../Events/HitProxy.md)
- [GetHitProxyOwner](../Queries/GetHitProxyOwner.md)
- [IsHitProxy](../Queries/IsHitProxy.md)
- [IsHitProxyOwner](../Queries/IsHitProxyOwner.md)
- [DetachHitProxy](DetachHitProxy.md)
- [DetachAllHitProxies](DetachAllHitProxies.md)
- [IterateHitProxies](IterateHitProxies.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AttachHitProxy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AttachHitProxy)
- [Source](https://docs.baldursgate3.game/index.php?title=AttachHitProxy)
