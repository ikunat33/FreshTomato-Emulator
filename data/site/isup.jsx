//	
etherstates = {	port0: 'DOWN',
	port1: 'DOWN',
	port2: '1000FD',
	port3: 'DOWN',
	port4: 'DOWN'
};

//	
if (typeof nvram === 'undefined' || nvram.length == 0) nvram = { };
ddnsx_wanip = '0.0.0.0';
nvram.wan_dns = '';
nvram.wan_proto = 'dhcp';
ddnsx2_wanip = '0.0.0.0';
nvram.wan2_dns = '';
nvram.wan2_proto = 'disabled';
ddnsx3_wanip = '0.0.0.0';
nvram.wan3_dns = '';
nvram.wan3_proto = 'disabled';
ddnsx4_wanip = '0.0.0.0';
nvram.wan4_dns = '';
nvram.wan4_proto = 'disabled';
ddnsx0_ip_get = 'wan';
ddnsx1_ip_get = 'wan';
ddnsx2_ip_get = 'wan';
ddnsx3_ip_get = 'wan';
nvram.dnscrypt_proxy = '';
nvram.stubby_proxy = '0';
nvram.dnscrypt_priority = '';
nvram.stubby_priority = '2';
ddnsx_msg = ['','','',''];
ddnsx_last = ['','','',''];

if (typeof stats === 'undefined' || stats.length == 0) stats = { };
stats.dns = [[],[],[],[]];
isup = {};
isup.notice_iptables = '';
isup.notice_ip6tables = '';
isup.notice_cifs = '';
isup.notice_jffs = '';
//	
brcmnand = {
	mnt: 0,
	size: 93847552,
	free: 0
};

//	
cifs1 = {
	mnt: 0,
	size: 0,
	free: 0
};

//	
cifs2 = {
	mnt: 0,
	size: 0,
	free: 0
};

isup.time = '<span class="blinking">Not Available</span>';
isup.ntp = '<span class="blinking">Not Available</span>';
isup.telnetd = parseInt('1');
isup.miniupnpd = parseInt('0');
isup.dnsmasq = parseInt('1');
isup.qos = 0;
isup.bwl = 0;
var OVPN_CLIENT_COUNT = 3;
isup.vpnclient3 = parseInt('0');
isup.vpnclient1 = parseInt('0');
isup.vpnclient2 = parseInt('0');
var OVPN_SERVER_COUNT = 2;
isup.vpnserver1 = parseInt('0');
isup.vpnserver2 = parseInt('0');
isup.pptpclient = parseInt('0');
isup.pptpd = parseInt('0');
var WG_INTERFACE_COUNT = 3;
isup.wireguard0 = parseInt('0');
isup.wireguard1 = parseInt('0');
isup.wireguard2 = parseInt('0');
isup.dropbear = parseInt('1');
isup.minidlna = parseInt('0');
isup.tincd = parseInt('0');
isup.samba = parseInt('0');
isup.ftpd = parseInt('0');
