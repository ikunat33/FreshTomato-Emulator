//	
wl_ifaces = [ ['eth1','1',1,-1,'FreshTomato50-1','E8:FC:AF:F6:CA:FB',1,4,'ap','00:00:00:00:00:00'],['eth2','0',0,-1,'FreshTomato24','E8:FC:AF:F6:CA:F7',1,4,'ap','00:00:00:00:00:00'],['eth3','2',2,-1,'FreshTomato50-2','E8:FC:AF:F6:CA:FF',1,4,'ap','00:00:00:00:00:00']];

//	
wl_bands = [ [ '1'],[ '2'],[ '1'] ];

//	
MAX_BRIDGE_ID = 3;
MAX_VLAN_ID = 15;
MAXWAN_NUM = 4;
MAX_PORT_ID = 4
var xifs = [['wan','wan2','wan3','wan4','lan','lan1','lan2','lan3'],['WAN0','WAN1','WAN2','WAN3','LAN0','LAN1','LAN2','LAN3']];

nvram = {
	'wl_nband': '2',
	'wl1_nband': '1',
	'wl0_nband': '2',
	'wl2_nband': '1',
	'wl_unit': '0',
	'http_id': 'TID3542708505caa3dc',
	'web_mx': 'status,bwm',
	'web_pb': '',
	'os_updated': '0'};

function wl_fface(uidx) {
return wl_ifaces[uidx][1];
}
function wl_unit(uidx) {
return wl_ifaces[uidx][2];
}
function wl_sunit(uidx) {
return wl_ifaces[uidx][3];
}
function wl_uidx(unit) {
for (var u = 0; u < wl_ifaces.length; ++u) {
if (wl_ifaces[u][2] == unit) return u;
}
return -1;
}
function wl_ifidx(ifname) {
for (var u = 0; u < wl_ifaces.length; ++u) {
if (wl_ifaces[u][0] == ifname) return u;
}
return -1;
}
function wl_ifidxx(ifname) {
for (var u = 0; u < wl_ifaces.length; ++u) {
if (wl_ifaces[u][1] == ifname) return u;
}
return -1;
}
function wl_display_ifname(uidx) {
return wl_ifaces[uidx][0]+(wl_sunit(uidx) < 0 ?
' (wl'+wl_fface(uidx)+')' : '')+((wl_bands[uidx].length == 1) ?
((wl_bands[uidx][0] == '1') ? ' / 5 GHz' : ' / 2.4 GHz') : ((nvram['wl'+wl_unit(uidx)+'_nband'] == 1) ?
' / 5 GHz' : ' / 2.4 GHz'));
}
