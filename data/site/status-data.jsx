//	
MAX_BRIDGE_ID = 3;
MAX_VLAN_ID = 15;
MAXWAN_NUM = 4;
MAX_PORT_ID = 4
var xifs = [['wan','wan2','wan3','wan4','lan','lan1','lan2','lan3'],['WAN0','WAN1','WAN2','WAN3','LAN0','LAN1','LAN2','LAN3']];

nvram = {
	'router_name': 'eros',
	'wan_domain': 'erebus',
	'wan_hostname': 'eros',
	'wan_dns': '',
	'wan2_dns': '',
	'wan3_dns': '',
	'wan4_dns': '',
	'lan_hwaddr': 'E8:FC:AF:F6:CA:F5',
	'lan_proto': 'dhcp',
	'lan1_proto': '',
	'lan2_proto': '',
	'lan3_proto': '',
	'lan_ipaddr': '20.30.40.1',
	'lan1_ipaddr': '',
	'lan2_ipaddr': '',
	'lan3_ipaddr': '',
	'dhcpd_startip': '20.30.40.2',
	'dhcpd1_startip': '',
	'dhcpd2_startip': '',
	'dhcpd3_startip': '',
	'dhcpd_endip': '20.30.40.14',
	'dhcpd1_endip': '',
	'dhcpd2_endip': '',
	'dhcpd3_endip': '',
	'lan_netmask': '255.255.255.240',
	'lan1_netmask': '',
	'lan2_netmask': '',
	'lan3_netmask': '',
	'wl_security_mode': 'disabled',
	'wl1_security_mode': 'disabled',
	'wl0_security_mode': 'disabled',
	'wl2_security_mode': 'disabled',
	'wl_crypto': 'aes',
	'wl1_crypto': 'aes',
	'wl0_crypto': 'aes',
	'wl2_crypto': 'aes',
	'wl_mode': 'ap',
	'wl1_mode': 'ap',
	'wl0_mode': 'ap',
	'wl2_mode': 'ap',
	'wl_wds_enable': '0',
	'wl1_wds_enable': '0',
	'wl0_wds_enable': '0',
	'wl2_wds_enable': '0',
	'wl_hwaddr': '',
	'wl1_hwaddr': 'E8:FC:AF:F6:CA:FB',
	'wl0_hwaddr': 'E8:FC:AF:F6:CA:F7',
	'wl2_hwaddr': 'E8:FC:AF:F6:CA:FF',
	'wl_net_mode': 'mixed',
	'wl1_net_mode': 'mixed',
	'wl0_net_mode': 'mixed',
	'wl2_net_mode': 'mixed',
	'wl_radio': '1',
	'wl1_radio': '0',
	'wl0_radio': '0',
	'wl2_radio': '0',
	'wl_channel': '6',
	'wl1_channel': '100',
	'wl0_channel': '6',
	'wl2_channel': '40',
	'lan_gateway': '0.0.0.0',
	'wl_ssid': 'FreshTomato24',
	'wl1_ssid': 'FreshTomato50-1',
	'wl0_ssid': 'FreshTomato24',
	'wl2_ssid': 'FreshTomato50-2',
	'wl_closed': '0',
	'wl1_closed': '0',
	'wl0_closed': '0',
	'wl2_closed': '0',
	'wl_nband': '2',
	'wl1_nband': '1',
	'wl0_nband': '2',
	'wl2_nband': '1',
	't_model_name': 'Netgear R8000',
	't_features': '0x1C1',
	'lan_ifname': 'br0',
	'lan1_ifname': '',
	'lan2_ifname': '',
	'lan3_ifname': '',
	'lan_ifnames': 'vlan10 eth1 eth2 eth3',
	'lan1_ifnames': '',
	'lan2_ifnames': '',
	'lan3_ifnames': '',
	'wan_ifnames': 'vlan2',
	'wan2_ifnames': '',
	'wan3_ifnames': '',
	'wan4_ifnames': '',
	'tomatoanon_enable': '0',
	'tomatoanon_answer': '',
	'lan_desc': '1',
	'wan_ppp_get_ip': '0.0.0.0',
	'wan2_ppp_get_ip': '',
	'wan3_ppp_get_ip': '',
	'wan4_ppp_get_ip': '',
	'wan_pptp_dhcp': '0',
	'wan2_pptp_dhcp': '0',
	'wan3_pptp_dhcp': '0',
	'wan4_pptp_dhcp': '0',
	'wan_pptp_server_ip': '',
	'wan2_pptp_server_ip': '',
	'wan3_pptp_server_ip': '',
	'wan4_pptp_server_ip': '',
	'wan_ipaddr_buf': '',
	'wan2_ipaddr_buf': '',
	'wan3_ipaddr_buf': '',
	'wan4_ipaddr_buf': '',
	'wan_gateway': '0.0.0.0',
	'wan2_gateway': '0.0.0.0',
	'wan3_gateway': '0.0.0.0',
	'wan4_gateway': '0.0.0.0',
	'wan_gateway_get': '0.0.0.0',
	'wan2_gateway_get': '',
	'wan3_gateway_get': '',
	'wan4_gateway_get': '',
	'wan_get_domain': '',
	'wan2_get_domain': '',
	'wan3_get_domain': '',
	'wan4_get_domain': '',
	'wan_hwaddr': 'E8:FC:AF:F6:CB:05',
	'wan2_hwaddr': '',
	'wan3_hwaddr': '',
	'wan4_hwaddr': '',
	'wan_ipaddr': '0.0.0.0',
	'wan2_ipaddr': '0.0.0.0',
	'wan3_ipaddr': '0.0.0.0',
	'wan4_ipaddr': '0.0.0.0',
	'wan_netmask': '0.0.0.0',
	'wan2_netmask': '0.0.0.0',
	'wan3_netmask': '0.0.0.0',
	'wan4_netmask': '0.0.0.0',
	'wan_proto': 'dhcp',
	'wan2_proto': 'disabled',
	'wan3_proto': 'disabled',
	'wan4_proto': 'disabled',
	'wan_run_mtu': '1500',
	'wan2_run_mtu': '',
	'wan3_run_mtu': '',
	'wan4_run_mtu': '',
	'wan_sta': '',
	'wan2_sta': '',
	'wan3_sta': '',
	'wan4_sta': '',
	'mwan_num': '1',
	'wan_modem_type': '',
	'wan2_modem_type': '',
	'wan3_modem_type': '',
	'wan4_modem_type': '',
	'wan_hilink_ip': '0.0.0.0',
	'wan2_hilink_ip': '0.0.0.0',
	'wan3_hilink_ip': '0.0.0.0',
	'wan4_hilink_ip': '0.0.0.0',
	'wan_status_script': '0',
	'wan2_status_script': '0',
	'wan3_status_script': '0',
	'wan4_status_script': '0',
	'mwan_cktime': '0',
	'wan_weight': '1',
	'wan2_weight': '1',
	'wan3_weight': '1',
	'wan4_weight': '1',
	'wan_ck_pause': '0',
	'wan2_ck_pause': '0',
	'wan3_ck_pause': '0',
	'wan4_ck_pause': '0',
	'dnscrypt_proxy': '',
	'dnscrypt_priority': '',
	'stubby_proxy': '0',
	'stubby_priority': '2',
	'wl_unit': '0',
	'http_id': 'TID3542708505caa3dc',
	'web_mx': 'status,bwm',
	'web_pb': '',
	'os_updated': '0'};

//	
nvstat = { size: 65536, free: 26840 };

//	
etherstates = {	port0: 'DOWN',
	port1: 'DOWN',
	port2: '1000FD',
	port3: 'DOWN',
	port4: 'DOWN'
};

//	
anonupdate = {	update: 'no'
};

//	
sysinfo = {
	uptime: 1107066,
	uptime_s: '12 days, 19h 31m 06s',
	loads: [192, 960, 2976],
	totalram: 261656576,
	freeram: 226930688,
	bufferram: 5144576,
	cached: 11780096,
	totalswap: 0,
	freeswap: 0,
	totalfreeram: 245362688,
	procs: 51,
	flashsize: 128,
	systemtype: 'ARMv7 Processor rev 0 (v7l)',
	cpuclk: '1000 MHz (dual',
	cputemp: '48',
	wlsense: 'eth2: 2.4G - --&#176;C&nbsp;/&nbsp;--&#176;F&nbsp;&nbsp;&nbsp;&nbsp;eth1: 5G - --&#176;C&nbsp;/&nbsp;--&#176;F&nbsp;&nbsp;&nbsp;&nbsp;eth3: 5G - --&#176;C&nbsp;/&nbsp;--&#176;F',
	cfeversion: 'v1.0.8',
	jiffies: '130057 0 407222 220871423 151 0 4296 0 0 0'
};

//	
wlstats = [ { radio: 0, client: 0, channel:  149, mhz: 5745, rate: 1200, ctrlsb: 'none', nbw: 20, rssi: 0, noise: -99, intf: 0 }
,{ radio: 0, client: 0, channel:  6, mhz: 2437, rate: 1200, ctrlsb: 'upper', nbw: 40, rssi: 0, noise: -99, intf: -1 }
,{ radio: 0, client: 0, channel:  36, mhz: 5180, rate: 1200, ctrlsb: 'none', nbw: 20, rssi: 0, noise: -99, intf: 0 }
];

function setColor(n) {
if (n >= 95)
return '#ff6f59';
else if (n >= 75)
return '#f9c05c';
else
return '#6fbf3d';
}
stats = { };
var a, b, i;
stats.time = '<span class="blinking">Not Available</span>';
stats.wanlease = ['00h 00m 00s'];
stats.wanuptime = ['--','--','--','--'];
stats.wanup = [0,0,0,0];
stats.dns = [[],[],[],[]];
stats.wanstatus = ['<b>Renewing...</b>','<b>Disconnected</b>','<b>Disconnected</b>','<b>Disconnected</b>'];
stats.anon_enable = nvram.tomatoanon_enable;
stats.anon_answer = nvram.tomatoanon_answer;
stats.lan_desc = nvram.lan_desc;
if (typeof(last_wan_proto) == 'undefined')
last_wan_proto = nvram.wan_proto;
else if (last_wan_proto != nvram.wan_proto)
reloadPage();
stats.flashsize = sysinfo.flashsize+' MB';
stats.cpumhz = sysinfo.cpuclk+'-core)';
stats.cputemp = sysinfo.cputemp+'°';
stats.systemtype = sysinfo.systemtype;
stats.cfeversion = sysinfo.cfeversion;
stats.cpuload = ((sysinfo.loads[0] / 65536.0).toFixed(2)+'<small> / </small> '+(sysinfo.loads[1] / 65536.0).toFixed(2)+'<small> / </small>'+(sysinfo.loads[2] / 65536.0).toFixed(2));
stats.uptime = sysinfo.uptime_s;
stats.freqcpu = nvram.clkfreq;
var total_jiffies = 0;
var jiffylist = sysinfo.jiffies.split(' ');
for (i = 0; i < jiffylist.length; ++i)
total_jiffies += parseInt(jiffylist[i]);
var diff_idle = jiffylist[3] - lastjiffiesidle;
var diff_total = total_jiffies - lastjiffiestotal;
lastjiffiesusage = (1000*(diff_total-diff_idle)/diff_total)/10;
lastjiffiestotal = total_jiffies;
lastjiffiesidle = jiffylist[3];
stats.cpupercent = lastjiffiesusage.toFixed(2)+'%<div class="progress-wrapper"><div class="progress-container"><div class="progress-bar" style="background-color:'+setColor(lastjiffiesusage.toFixed(2))+';width:'+lastjiffiesusage.toFixed(2)+'%"></div></div></div>';
stats.wlsense = sysinfo.wlsense;
a = sysinfo.totalram;
b = sysinfo.totalfreeram;
stats.memory = scaleSize(a - b)+' / '+scaleSize(a)+' <small>('+((a - b) / a * 100.0).toFixed(2)+'%)</small><div class="progress-wrapper"><div class="progress-container"><div class="progress-bar" style="background-color:'+setColor(((a - b) / a * 100.0).toFixed(2))+';width:'+((a - b) / a * 100.0).toFixed(2)+'%"></div></div></div>';
if (sysinfo.totalswap > 0) {
a = sysinfo.totalswap;
b = sysinfo.freeswap;
stats.swap = scaleSize(a - b)+' / '+scaleSize(a)+' <small>('+((a - b) / a * 100.0).toFixed(2)+'%)</small><div class="progress-wrapper"><div class="progress-container"><div class="progress-bar" style="background-color:'+setColor(((a - b) / a * 100.0).toFixed(2))+';width:'+((a - b) / a * 100.0).toFixed(2)+'%"></div></div></div>';
} else
stats.swap = '';
var dns = [];
if (nvram.dnscrypt_proxy == 1 || nvram.stubby_proxy == 1) {
for (i = 0; i < stats.dns.length; ++i) {
dns[i] = '<a href="advanced-dhcpdns.asp">'+(nvram.dnscrypt_proxy == 1 ? 'dnscrypt-proxy' : 'Stubby')+'</a>';
if ((nvram.dnscrypt_proxy == 1 && nvram.dnscrypt_priority == 2) || (nvram.stubby_proxy == 1 && nvram.stubby_priority == 2)) 
stats.dns[i] = 'Only: '+dns[i];
else if ((nvram.dnscrypt_proxy == 1 && nvram.dnscrypt_priority == 1) || (nvram.stubby_proxy == 1 && nvram.stubby_priority == 1)) 
stats.dns[i] = 'In order of (failover) preference: '+dns[i]+(stats.dns[i] > '' ? ','+stats.dns[i] : '');
else
stats.dns[i] = 'Use all: '+dns[i]+(stats.dns[i] > '' ? ','+stats.dns[i] : '');
}
}
stats.wanip = [];
stats.wannetmask = [];
stats.wangateway = [];
stats.wanweight = [];
stats.wanck_pause = [];
for (var uidx = 1; uidx <= nvram.mwan_num; ++uidx) {
var u = (uidx > 1) ? uidx : '';
stats.wanip[uidx - 1] = nvram['wan'+u+'_ipaddr'];
stats.wannetmask[uidx - 1] = nvram['wan'+u+'_netmask'];
stats.wangateway[uidx - 1] = nvram['wan'+u+'_gateway_get'];
if (stats.wangateway[uidx - 1] == '0.0.0.0' || stats.wangateway[uidx - 1] == '')
stats.wangateway[uidx - 1] = nvram['wan'+u+'_gateway'];
switch (nvram['wan'+u+'_proto']) {
case 'pptp':
case 'l2tp':
case 'pppoe':
if (stats.wanup[uidx - 1]) {
stats.wanip[uidx - 1] = nvram['wan'+u+'_ppp_get_ip'];
if (nvram['wan'+u+'_pptp_dhcp'] == '1') {
if (nvram['wan'+u+'_ipaddr'] != '' && nvram['wan'+u+'_ipaddr'] != '0.0.0.0' && nvram['wan'+u+'_ipaddr'] != stats.wanip[uidx - 1])
stats.wanip[uidx - 1] += '&nbsp;&nbsp;<small>(DHCP: '+nvram['wan'+u+'_ipaddr']+')</small>';
if (nvram['wan'+u+'_gateway'] != '' && nvram['wan'+u+'_gateway']  != '0.0.0.0' && nvram['wan'+u+'_gateway']  != stats.wangateway[uidx - 1])
stats.wangateway[uidx - 1] += '&nbsp;&nbsp;<small>(DHCP: '+nvram['wan'+u+'_gateway']+')</small>';
}
if (stats.wannetmask[uidx - 1] == '0.0.0.0')
stats.wannetmask[uidx - 1] = '255.255.255.255';
}
else if (nvram['wan'+u+'_proto'] == 'pptp')
stats.wangateway[uidx - 1] = nvram['wan'+u+'_pptp_server_ip'];
break;
default:
if (!stats.wanup[uidx - 1]) {
stats.wanip[uidx - 1] = '0.0.0.0';
stats.wannetmask[uidx - 1] = '0.0.0.0';
stats.wangateway[uidx - 1] = '0.0.0.0';
}
}
stats.wanweight[uidx - 1] = nvram['wan'+u+'_weight'];
stats.wanck_pause[uidx - 1] = nvram['wan'+u+'_ck_pause'];
}
stats.ip6_duid = ((typeof(sysinfo.ip6_duid) != 'undefined') ? sysinfo.ip6_duid : '')+'';
stats.ip6_wan = ((typeof(sysinfo.ip6_wan) != 'undefined') ? sysinfo.ip6_wan : '')+'';
stats.ip6_wan_dns1 = ((typeof(sysinfo.ip6_wan_dns1) != 'undefined') ? sysinfo.ip6_wan_dns1 : '')+'';
stats.ip6_wan_dns2 = ((typeof(sysinfo.ip6_wan_dns2) != 'undefined') ? sysinfo.ip6_wan_dns2 : '')+'';
stats.ip6_lan = ((typeof(sysinfo.ip6_lan) != 'undefined') ? sysinfo.ip6_lan : '')+'';
stats.ip6_lan_ll = ((typeof(sysinfo.ip6_lan_ll) != 'undefined') ? sysinfo.ip6_lan_ll : '')+'';
stats.ip6_lan1 = ((typeof(sysinfo.ip6_lan1) != 'undefined') ? sysinfo.ip6_lan1 : '')+'';
stats.ip6_lan1_ll = ((typeof(sysinfo.ip6_lan1_ll) != 'undefined') ? sysinfo.ip6_lan1_ll : '')+'';
stats.ip6_lan2 = ((typeof(sysinfo.ip6_lan2) != 'undefined') ? sysinfo.ip6_lan2 : '')+'';
stats.ip6_lan2_ll = ((typeof(sysinfo.ip6_lan2_ll) != 'undefined') ? sysinfo.ip6_lan2_ll : '')+'';
stats.ip6_lan3 = ((typeof(sysinfo.ip6_lan3) != 'undefined') ? sysinfo.ip6_lan3 : '')+'';
stats.ip6_lan3_ll = ((typeof(sysinfo.ip6_lan3_ll) != 'undefined') ? sysinfo.ip6_lan3_ll : '')+'';
stats.channel = [];
stats.interference = [];
stats.qual = [];
for (var uidx = 0; uidx < wl_ifaces.length; ++uidx) {
a = i = wlstats[uidx].channel * 1;
if (i < 0)
i = -i;
stats.channel.push('<a href="tools-survey.asp">'+((i) ? i+'' : 'Auto')+((wlstats[uidx].mhz) ? ' - '+(wlstats[uidx].mhz / 1000.0).toFixed(3)+' <small>GHz</small>' : '')+'</a>'+((a < 0) ? ' <small>(scanning...)</small>' : ''));
stats.interference.push((wlstats[uidx].intf >= 0) ? ((wlstats[uidx].intf) ? 'Severe' : 'Acceptable') : '');
a = wlstats[uidx].nbw * 1;
wlstats[uidx].nbw = (a > 0) ? (a+' <small>MHz</small>') : 'Auto';
if (wlstats[uidx].radio) {
a = wlstats[uidx].rate * 1;
if (a > 0)
wlstats[uidx].rate = Math.floor(a / 2) + ((a & 1) ? '.5' : '')+' <small>Mbps</small>';
else
wlstats[uidx].rate = '-';
if (wlstats[uidx].client) {
b = wlstats[uidx].rssi * 1;
if (b != -999 && b != 0) {
if (b >= -50)
a = 100;
else if (b >= -80) 
a = Math.round(24 + ((b + 80) * 26) / 10);
else if (b >= -90) 
a = Math.round(24 + ((b + 90) * 26) / 10);
else
a = 0;
}
else
a = -1;
stats.qual.push(a < 0 ? '' : a+' <img src="bar'+MIN(MAX(Math.floor(a / 12), 1), 6)+'.gif" alt="">');
}
else
stats.qual.push('');
wlstats[uidx].noise += ' <small>dBm</small>';
wlstats[uidx].rssi += ' <small>dBm</small>';
}
else {
wlstats[uidx].rate = '';
wlstats[uidx].noise = '';
wlstats[uidx].rssi = '';
stats.qual.push('');
}
if (wl_ifaces[uidx][6] != 1)
wlstats[uidx].ifstatus = '<b>Down</b>';
else {
wlstats[uidx].ifstatus = 'Up';
for (i = 0; i < xifs[0].length ; ++i) {
if ((nvram[xifs[0][i]+'_ifnames']).indexOf(wl_ifaces[uidx][0]) >= 0) {
wlstats[uidx].ifstatus = wlstats[uidx].ifstatus+' ('+xifs[1][i]+')';
break;
}
}
}
}
