### Description

Transforms local coordinates + rotation pair from `_Object`'s local coordinate space to world coordinate space.

### Full Definitions

`query GetWorldTransformFromLocal((GUIDSTRING)_Object, (REAL)_LocX, (REAL)_LocY, (REAL)_LocZ, (REAL)_LocXDeg, (REAL)_LocYDeg, (REAL)_LocZDeg, [out](REAL)_WorldX, [out](REAL)_WorldY, [out](REAL)_WorldZ, [out](REAL)_WorldXDeg, [out](REAL)_WorldYDeg, [out](REAL)_WorldZDeg)`

### Example(s)

```
PROC
PROC_Combat_DragonHitProxy_UpdatePositions()
AND
DB_Combat_Dragon_HitProxies(_Proxy, _Identifier, _ProxyOwner, _Xoffset, _Yoffset, _Zoffset)
AND
GetWorldTransformFromLocal(_ProxyOwner, _Xoffset,_Yoffset,_Zoffset, 0.0 , 0.0, 0.0, _DestX, _DestY, _DestZ, _, _, _)
THEN
TeleportToPosition(_Proxy,_DestX, _DestY, _DestZ,"",0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetWorldTransformFromLocal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetWorldTransformFromLocal)
- [Source](https://docs.baldursgate3.game/index.php?title=GetWorldTransformFromLocal)
