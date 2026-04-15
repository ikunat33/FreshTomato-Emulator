Jan  1 01:00:04 eros syslog.info syslogd started: BusyBox v1.37.0
Jan  1 01:00:04 eros kern.notice kernel: klogd started: BusyBox v1.37.0 (2025-12-18 17:45:40 CET)
Jan  1 01:00:04 eros kern.notice kernel: Linux version 2.6.36.4brcmarm (pedro@debian12) (gcc version 5.3.0 (Buildroot 2016.02-gdf9f423) ) #2 SMP PREEMPT Thu Dec 18 18:05:33 CET 2025
Jan  1 01:00:04 eros kern.warn kernel: CPU: ARMv7 Processor [413fc090] revision 0 (ARMv7), cr=10c53c7f
Jan  1 01:00:04 eros kern.warn kernel: CPU: VIPT nonaliasing data cache, VIPT nonaliasing instruction cache
Jan  1 01:00:04 eros kern.warn kernel: Machine: Northstar Prototype
Jan  1 01:00:04 eros kern.warn kernel: Ignoring unrecognised tag 0x00000000
Jan  1 01:00:04 eros kern.info kernel: bootconsole [earlycon0] enabled
Jan  1 01:00:04 eros kern.warn kernel: Memory policy: ECC disabled, Data cache writealloc
Jan  1 01:00:04 eros kern.info kernel: MPCORE found at 19020000
Jan  1 01:00:04 eros kern.debug kernel: On node 0 totalpages: 65536
Jan  1 01:00:04 eros kern.debug kernel:   DMA zone: 512 pages used for memmap
Jan  1 01:00:04 eros kern.debug kernel:   DMA zone: 0 pages reserved
Jan  1 01:00:04 eros kern.debug kernel:   DMA zone: 65024 pages, LIFO batch:15
Jan  1 01:00:04 eros kern.info kernel: PERCPU: Embedded 7 pages/cpu @c8206000 s5376 r8192 d15104 u65536
Jan  1 01:00:04 eros kern.info kernel: pcpu-alloc: s5376 r8192 d15104 u65536 alloc=16*4096
Jan  1 01:00:04 eros kern.info kernel: pcpu-alloc: [0] 0 [0] 1 
Jan  1 01:00:04 eros kern.warn kernel: Built 1 zonelists in Zone order, mobility grouping on.  Total pages: 65024
Jan  1 01:00:04 eros user.info preinit[1]: Netgear R8000: FreshTomato - reset USB Power Supply (done)
Jan  1 01:00:04 eros kern.notice kernel: Kernel command line: root=/dev/mtdblock2 console=ttyS0,115200 init=/sbin/preinit earlyprintk debug
Jan  1 01:00:04 eros kern.info kernel: PID hash table entries: 1024 (order: 0, 4096 bytes)
Jan  1 01:00:04 eros kern.info kernel: Dentry cache hash table entries: 32768 (order: 5, 131072 bytes)
Jan  1 01:00:04 eros kern.info kernel: Inode-cache hash table entries: 16384 (order: 4, 65536 bytes)
Jan  1 01:00:04 eros kern.info kernel: Memory: 256MB = 256MB total
Jan  1 01:00:04 eros kern.notice kernel: Memory: 255316k/255316k available, 6828k reserved, 0K highmem
Jan  1 01:00:04 eros kern.notice kernel: Virtual kernel memory layout:
Jan  1 01:00:04 eros kern.notice kernel:     vector  : 0xffff0000 - 0xffff1000   (   4 kB)
Jan  1 01:00:05 eros kern.notice kernel:     fixmap  : 0xfff00000 - 0xfffe0000   ( 896 kB)
Jan  1 01:00:05 eros kern.notice kernel:     DMA     : 0xf7e00000 - 0xffe00000   ( 128 MB)
Jan  1 01:00:05 eros kern.notice kernel:     vmalloc : 0xd0800000 - 0xf0000000   ( 504 MB)
Jan  1 01:00:05 eros kern.notice kernel:     lowmem  : 0xc0000000 - 0xd0000000   ( 256 MB)
Jan  1 01:00:05 eros kern.notice kernel:     modules : 0xbf000000 - 0xc0000000   (  16 MB)
Jan  1 01:00:05 eros kern.notice kernel:       .init : 0xc0008000 - 0xc003c000   ( 208 kB)
Jan  1 01:00:05 eros kern.notice kernel:       .text : 0xc003c000 - 0xc03e8000   (3760 kB)
Jan  1 01:00:05 eros kern.notice kernel:       .data : 0xc03fe000 - 0xc04225c0   ( 146 kB)
Jan  1 01:00:05 eros kern.info kernel: SLUB: Genslabs=11, HWalign=32, Order=0-3, MinObjects=0, CPUs=2, Nodes=1
Jan  1 01:00:05 eros kern.info kernel: Hierarchical RCU implementation.
Jan  1 01:00:05 eros kern.info kernel: 	RCU-based detection of stalled CPUs is disabled.
Jan  1 01:00:05 eros kern.info kernel: 	Verbose stalled-CPUs detection is disabled.
Jan  1 01:00:05 eros kern.info kernel: NR_IRQS:256
Jan  1 01:00:05 eros kern.info kernel: MPCORE GIC init
Jan  1 01:00:05 eros kern.warn kernel: External imprecise Data abort at addr=0x0, fsr=0x1c06 ignored.
Jan  1 01:00:05 eros kern.info kernel: MPCORE Global Timer Clock 500000000Hz
Jan  1 01:00:05 eros kern.info kernel: Calibrating delay loop... 1998.84 BogoMIPS (lpj=9994240)
Jan  1 01:00:05 eros kern.info kernel: pid_max: default: 32768 minimum: 301
Jan  1 01:00:05 eros kern.warn kernel: Mount-cache hash table entries: 512
Jan  1 01:00:05 eros kern.info kernel: CPU: Testing write buffer coherency: ok
Jan  1 01:00:05 eros kern.info kernel: MPCORE Private timer setup CPU0
Jan  1 01:00:05 eros kern.info kernel: Calibrating local timer... 499.881MHz.
Jan  1 01:00:05 eros kern.info kernel: L310: cache controller enabled 16 ways, CACHE_ID 0x410000c8, AUX_CTRL 0x7a130800
Jan  1 01:00:05 eros kern.warn kernel: CPU1: Booted secondary processor
Jan  1 01:00:05 eros kern.info kernel: MPCORE Private timer setup CPU1
Jan  1 01:00:05 eros kern.info kernel: Brought up 2 CPUs
Jan  1 01:00:05 eros kern.info kernel: SMP: Total of 2 processors activated (3997.69 BogoMIPS).
Jan  1 01:00:05 eros kern.info kernel: devtmpfs: initialized
Jan  1 01:00:05 eros kern.info kernel: atomic64 test passed
Jan  1 01:00:05 eros kern.info kernel: NET: Registered protocol family 16
Jan  1 01:00:05 eros kern.warn kernel: Found a Mxic NAND flash:
Jan  1 01:00:05 eros kern.warn kernel: Total size:  128MB
Jan  1 01:00:05 eros kern.warn kernel: Block size:  128KB
Jan  1 01:00:05 eros kern.warn kernel: Page Size:   2048B
Jan  1 01:00:05 eros kern.warn kernel: OOB Size:    64B
Jan  1 01:00:05 eros kern.warn kernel: Sector size: 512B
Jan  1 01:00:05 eros kern.warn kernel: Spare size:  16B
Jan  1 01:00:05 eros kern.warn kernel: ECC level:   8 (8-bit)
Jan  1 01:00:05 eros kern.warn kernel: Device ID: 0xc2 0xf1 0x80 0x1d 0xc2 0xf1
Jan  1 01:00:05 eros kern.info kernel: CCA UART Clock Config: Sel=1 Ovr=1 Div=48
Jan  1 01:00:05 eros kern.info kernel: CCA UART Clock rate 125000000Hz
Jan  1 01:00:05 eros kern.notice kernel: ACP (Accelerator Coherence Port) enabled
Jan  1 01:00:05 eros kern.warn kernel: bio: create slab <bio-0> at 0
Jan  1 01:00:05 eros kern.info kernel: Switching to clocksource mpcore_gtimer
Jan  1 01:00:05 eros kern.info kernel: NET: Registered protocol family 2
Jan  1 01:00:05 eros kern.info kernel: IP route cache hash table entries: 2048 (order: 1, 8192 bytes)
Jan  1 01:00:05 eros kern.info kernel: TCP established hash table entries: 8192 (order: 4, 65536 bytes)
Jan  1 01:00:05 eros kern.info kernel: TCP bind hash table entries: 8192 (order: 4, 98304 bytes)
Jan  1 01:00:05 eros kern.info kernel: TCP: Hash tables configured (established 8192 bind 8192)
Jan  1 01:00:05 eros kern.info kernel: TCP reno registered
Jan  1 01:00:05 eros kern.info kernel: UDP hash table entries: 128 (order: 0, 4096 bytes)
Jan  1 01:00:05 eros kern.info kernel: UDP-Lite hash table entries: 128 (order: 0, 4096 bytes)
Jan  1 01:00:05 eros kern.info kernel: NET: Registered protocol family 1
Jan  1 01:00:05 eros kern.debug kernel: PCI: CLS 0 bytes, default 32
Jan  1 01:00:05 eros kern.warn kernel: PCI: no core
Jan  1 01:00:05 eros kern.warn kernel: PCI: no core
Jan  1 01:00:05 eros kern.info kernel: PCI: scanning bus 0
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:00.0: reg 10: [mem 0x18000000-0x18000fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:00.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:01.0: reg 10: [mem 0x18001000-0x18001fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:01.0: reg 14: [mem 0x18002000-0x18002fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:01.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:02.0: reg 10: [mem 0x1802c000-0x1802cfff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:02.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:03.0: reg 10: [mem 0x18024000-0x18024fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:03.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:04.0: reg 10: [mem 0x18025000-0x18025fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:04.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:05.0: reg 10: [mem 0x18026000-0x18026fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:05.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:06.0: reg 10: [mem 0x18027000-0x18027fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:06.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:07.0: reg 10: [mem 0x18012000-0x18012fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:07.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:08.0: reg 10: [mem 0x18013000-0x18013fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:08.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:09.0: reg 10: [mem 0x18014000-0x18014fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:09.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0a.0: reg 10: [mem 0x1800b000-0x1800bfff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0a.0: reg 14: [mem 0x1800c000-0x1800cfff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0a.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0b.0: reg 10: [mem 0x18022000-0x18022fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0b.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0b.1: reg 10: [mem 0x18021000-0x18021fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0b.1: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0c.0: reg 10: [mem 0x18023000-0x18023fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0c.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0d.0: reg 10: [mem 0x18020000-0x18020fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0d.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0e.0: reg 10: [mem 0x1802a000-0x1802afff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0e.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0f.0: reg 10: [mem 0x18210000-0x1821ffff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:0f.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:10.0: reg 10: [mem 0x18010000-0x18010fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:10.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:11.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:12.0: reg 10: [mem 0x18028000-0x18028fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:12.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:13.0: reg 10: [mem 0x18029000-0x18029fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0000:00:13.0: reg 30: [mem 0x00000000-0x000007ff pref]
Jan  1 01:00:05 eros kern.warn kernel: PCI: Fixing up bus 0
Jan  1 01:00:05 eros kern.info kernel: PCIE1 link=1
Jan  1 01:00:05 eros kern.info kernel: PCIE1 switching to GEN2
Jan  1 01:00:05 eros kern.info kernel: PCIE1 link=1
Jan  1 01:00:05 eros kern.debug kernel: pci 0001:00:00.0: PME# supported from D0 D3hot D3cold
Jan  1 01:00:05 eros kern.debug kernel: pci 0001:00:00.0: PME# disabled
Jan  1 01:00:05 eros kern.warn kernel: PCI: Fixing up bus 0
Jan  1 01:00:05 eros kern.info kernel: PCI: bus0: Fast back to back transfers disabled
Jan  1 01:00:05 eros kern.debug kernel: pci 0001:01:00.0: reg 10: [mem 0x00000000-0x00007fff 64bit]
Jan  1 01:00:05 eros kern.debug kernel: pci 0001:01:00.0: reg 18: [mem 0x00000000-0x003fffff 64bit]
Jan  1 01:00:05 eros kern.debug kernel: pci 0001:01:00.0: supports D1 D2
Jan  1 01:00:05 eros kern.warn kernel: PCI: Fixing up bus 1
Jan  1 01:00:05 eros kern.info kernel: PCI: bus1: Fast back to back transfers disabled
Jan  1 01:00:05 eros kern.info kernel: pci 0001:00:00.0: BAR 8: assigned [mem 0x08000000-0x085fffff]
Jan  1 01:00:05 eros kern.info kernel: pci 0001:01:00.0: BAR 2: assigned [mem 0x08000000-0x083fffff 64bit]
Jan  1 01:00:05 eros kern.info kernel: pci 0001:01:00.0: BAR 2: set to [mem 0x08000000-0x083fffff 64bit] (PCI address [0x8000000-0x83fffff]
Jan  1 01:00:05 eros kern.info kernel: pci 0001:01:00.0: BAR 0: assigned [mem 0x08400000-0x08407fff 64bit]
Jan  1 01:00:05 eros kern.info kernel: pci 0001:01:00.0: BAR 0: set to [mem 0x08400000-0x08407fff 64bit] (PCI address [0x8400000-0x8407fff]
Jan  1 01:00:05 eros kern.info kernel: pci 0001:00:00.0: PCI bridge to [bus 01-01]
Jan  1 01:00:05 eros kern.info kernel: pci 0001:00:00.0:   bridge window [io  disabled]
Jan  1 01:00:05 eros kern.info kernel: pci 0001:00:00.0:   bridge window [mem 0x08000000-0x085fffff]
Jan  1 01:00:05 eros kern.info kernel: pci 0001:00:00.0:   bridge window [mem pref disabled]
Jan  1 01:00:05 eros kern.info kernel: PCIE2 link=1
Jan  1 01:00:05 eros kern.info kernel: PCIE2 switching to GEN2
Jan  1 01:00:05 eros kern.info kernel: PCIE2 link=1
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:00:00.0: PME# supported from D0 D3hot D3cold
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:00:00.0: PME# disabled
Jan  1 01:00:05 eros kern.warn kernel: PCI: Fixing up bus 0
Jan  1 01:00:05 eros kern.info kernel: PCI: bus0: Fast back to back transfers disabled
Jan  1 01:00:05 eros kern.warn kernel: PCIE: Doing PLX switch Init...Test Read = fb410003
Jan  1 01:00:05 eros kern.warn kernel: PCIE: Doing PLX switch Init...GPIO Read = 0000003c
Jan  1 01:00:05 eros kern.warn kernel: PCIE: Setting PEX8603 UpPort to 0dB de-emphasis.
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:01:00.0: reg 10: [mem 0x00000000-0x00003fff]
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:01:00.0: supports D1 D2
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:01:00.0: PME# supported from D0 D1 D2 D3hot D3cold
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:01:00.0: PME# disabled
Jan  1 01:00:05 eros kern.warn kernel: PCI: Fixing up bus 1
Jan  1 01:00:05 eros kern.info kernel: PCI: bus1: Fast back to back transfers disabled
Jan  1 01:00:05 eros kern.warn kernel: PCIE: Doing PLX switch Init...Test Read = fb410003
Jan  1 01:00:05 eros kern.warn kernel: PCIE: Doing PLX switch Init...GPIO Read = 00000000
Jan  1 01:00:05 eros kern.warn kernel: bm = a012
Jan  1 01:00:05 eros kern.warn kernel:  devfn = = 00000008, bus = 00000002
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:02:01.0: supports D1 D2
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:02:01.0: PME# supported from D0 D1 D2 D3hot D3cold
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:02:01.0: PME# disabled
Jan  1 01:00:05 eros kern.warn kernel: PCIE: Doing PLX switch Init...Test Read = fb410003
Jan  1 01:00:05 eros kern.warn kernel: PCIE: Doing PLX switch Init...GPIO Read = 00000000
Jan  1 01:00:05 eros kern.warn kernel: bm = a012
Jan  1 01:00:05 eros kern.warn kernel:  devfn = = 00000010, bus = 00000002
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:02:02.0: supports D1 D2
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:02:02.0: PME# supported from D0 D1 D2 D3hot D3cold
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:02:02.0: PME# disabled
Jan  1 01:00:05 eros kern.warn kernel: PCI: Fixing up bus 2
Jan  1 01:00:05 eros kern.info kernel: PCI: bus2: Fast back to back transfers disabled
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:03:00.0: reg 10: [mem 0x00000000-0x00007fff 64bit]
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:03:00.0: reg 18: [mem 0x00000000-0x003fffff 64bit]
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:03:00.0: supports D1 D2
Jan  1 01:00:05 eros kern.warn kernel: PCI: Fixing up bus 3
Jan  1 01:00:05 eros kern.info kernel: PCI: bus3: Fast back to back transfers disabled
Jan  1 01:00:05 eros kern.debug kernel: pci 0002:04:00.0: reg 10: [mem 0x00000000-0x00007fff 64bit]
Jan  1 01:00:06 eros kern.debug kernel: pci 0002:04:00.0: reg 18: [mem 0x00000000-0x003fffff 64bit]
Jan  1 01:00:06 eros kern.debug kernel: pci 0002:04:00.0: supports D1 D2
Jan  1 01:00:06 eros kern.warn kernel: PCI: Fixing up bus 4
Jan  1 01:00:06 eros kern.info kernel: PCI: bus4: Fast back to back transfers disabled
Jan  1 01:00:06 eros kern.info kernel: pci 0002:00:00.0: BAR 8: assigned [mem 0x40000000-0x40cfffff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:00:00.0: BAR 9: assigned [mem 0x40d00000-0x40efffff 64bit pref]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:01:00.0: BAR 8: assigned [mem 0x40000000-0x40bfffff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:01:00.0: BAR 9: assigned [mem 0x40d00000-0x40efffff 64bit pref]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:01:00.0: BAR 0: assigned [mem 0x40c00000-0x40c03fff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:01:00.0: BAR 0: set to [mem 0x40c00000-0x40c03fff] (PCI address [0x40c00000-0x40c03fff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:01:00.0: BAR 7: can't assign io (size 0x1000)
Jan  1 01:00:06 eros kern.info kernel: pci 0002:02:01.0: BAR 8: assigned [mem 0x40000000-0x405fffff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:02:02.0: BAR 8: assigned [mem 0x40600000-0x40bfffff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:02:01.0: BAR 9: assigned [mem 0x40d00000-0x40efffff 64bit pref]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:02:01.0: BAR 7: can't assign io (size 0x1000)
Jan  1 01:00:06 eros kern.info kernel: pci 0002:03:00.0: BAR 2: assigned [mem 0x40000000-0x403fffff 64bit]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:03:00.0: BAR 2: set to [mem 0x40000000-0x403fffff 64bit] (PCI address [0x40000000-0x403fffff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:03:00.0: BAR 0: assigned [mem 0x40400000-0x40407fff 64bit]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:03:00.0: BAR 0: set to [mem 0x40400000-0x40407fff 64bit] (PCI address [0x40400000-0x40407fff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:02:01.0: PCI bridge to [bus 03-03]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:02:01.0:   bridge window [io  disabled]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:02:01.0:   bridge window [mem 0x40000000-0x405fffff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:02:01.0:   bridge window [mem 0x40d00000-0x40efffff 64bit pref]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:04:00.0: BAR 2: assigned [mem 0x40800000-0x40bfffff 64bit]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:04:00.0: BAR 2: set to [mem 0x40800000-0x40bfffff 64bit] (PCI address [0x40800000-0x40bfffff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:04:00.0: BAR 0: assigned [mem 0x40600000-0x40607fff 64bit]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:04:00.0: BAR 0: set to [mem 0x40600000-0x40607fff 64bit] (PCI address [0x40600000-0x40607fff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:02:02.0: PCI bridge to [bus 04-04]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:02:02.0:   bridge window [io  disabled]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:02:02.0:   bridge window [mem 0x40600000-0x40bfffff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:02:02.0:   bridge window [mem pref disabled]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:01:00.0: PCI bridge to [bus 02-04]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:01:00.0:   bridge window [io  disabled]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:01:00.0:   bridge window [mem 0x40000000-0x40bfffff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:01:00.0:   bridge window [mem 0x40d00000-0x40efffff 64bit pref]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:00:00.0: PCI bridge to [bus 01-04]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:00:00.0:   bridge window [io  disabled]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:00:00.0:   bridge window [mem 0x40000000-0x40cfffff]
Jan  1 01:00:06 eros kern.info kernel: pci 0002:00:00.0:   bridge window [mem 0x40d00000-0x40efffff 64bit pref]
Jan  1 01:00:06 eros kern.info kernel: PCIE3 link=0
Jan  1 01:00:06 eros kern.notice kernel: VFS: Disk quotas dquot_6.5.2
Jan  1 01:00:06 eros kern.warn kernel: Dquot-cache hash table entries: 1024 (order 0, 4096 bytes)
Jan  1 01:00:06 eros kern.info kernel: squashfs: version 4.0 (2009/01/31) Phillip Lougher
Jan  1 01:00:06 eros kern.info kernel: fuse init (API version 7.15)
Jan  1 01:00:06 eros kern.info kernel: msgmni has been set to 498
Jan  1 01:00:06 eros kern.info kernel: io scheduler noop registered (default)
Jan  1 01:00:06 eros kern.info kernel: io scheduler deadline registered
Jan  1 01:00:06 eros kern.info kernel: io scheduler cfq registered
Jan  1 01:00:06 eros kern.info kernel: Serial: 8250/16550 driver, 2 ports, IRQ sharing disabled
Jan  1 01:00:06 eros kern.info kernel: serial8250.0: ttyS0 at MMIO 0x18000300 (irq = 117) is a 16550
Jan  1 01:00:06 eros kern.info kernel: console [ttyS0] enabled, bootconsole disabled
Jan  1 01:00:06 eros kern.info kernel: serial8250.0: ttyS1 at MMIO 0x18000400 (irq = 117) is a 16550
Jan  1 01:00:06 eros kern.info kernel: brd: module loaded
Jan  1 01:00:06 eros kern.info kernel: loop: module loaded
Jan  1 01:00:06 eros kern.err kernel: pflash: found no supported devices
Jan  1 01:00:06 eros kern.err kernel: bcmsflash: found no supported devices
Jan  1 01:00:06 eros kern.warn kernel: Boot partition size = 524288(0x80000)
Jan  1 01:00:06 eros kern.warn kernel: lookup_nflash_rootfs_offset: offset = 0x200000
Jan  1 01:00:06 eros kern.notice kernel: nflash: squash filesystem with lzma found at block 29
Jan  1 01:00:06 eros kern.notice kernel: Creating 5 MTD partitions on "nflash":
Jan  1 01:00:06 eros kern.notice kernel: 0x000000000000-0x000000080000 : "boot"
Jan  1 01:00:06 eros kern.notice kernel: 0x000000080000-0x000000200000 : "nvram"
Jan  1 01:00:06 eros kern.notice kernel: 0x000000200000-0x000002600000 : "linux"
Jan  1 01:00:06 eros kern.notice kernel: 0x0000003b219c-0x000002600000 : "rootfs"
Jan  1 01:00:06 eros kern.notice kernel: 0x000002600000-0x000002680000 : "board_data"
Jan  1 01:00:06 eros kern.info kernel: PPP generic driver version 2.4.2
Jan  1 01:00:06 eros kern.info kernel: PPP MPPE Compression module registered
Jan  1 01:00:06 eros kern.info kernel: NET: Registered protocol family 24
Jan  1 01:00:06 eros kern.info kernel: PPTP driver version 0.8.5
Jan  1 01:00:06 eros kern.info kernel: Mirror/redirect action on
Jan  1 01:00:06 eros kern.info kernel: u32 classifier
Jan  1 01:00:06 eros kern.info kernel:     Actions configured
Jan  1 01:00:06 eros kern.info kernel: Netfilter messages via NETLINK v0.30.
Jan  1 01:00:06 eros kern.info kernel: nf_conntrack version 0.5.0 (3989 buckets, 15956 max)
Jan  1 01:00:06 eros kern.info kernel: ctnetlink v0.93: registering with nfnetlink.
Jan  1 01:00:06 eros kern.info kernel: xt_time: kernel timezone is -0000
Jan  1 01:00:06 eros kern.info kernel: ip_tables: (C) 2000-2006 Netfilter Core Team
Jan  1 01:00:06 eros kern.info kernel: TCP cubic registered
Jan  1 01:00:06 eros kern.info kernel: NET: Registered protocol family 10
Jan  1 01:00:06 eros kern.info kernel: ip6_tables: (C) 2000-2006 Netfilter Core Team
Jan  1 01:00:06 eros kern.info kernel: NET: Registered protocol family 17
Jan  1 01:00:06 eros kern.info kernel: L2TP core driver, V2.0
Jan  1 01:00:06 eros kern.info kernel: PPPoL2TP kernel driver, V2.0
Jan  1 01:00:06 eros kern.info kernel: 802.1Q VLAN Support v1.8 Ben Greear <greearb@candelatech.com>
Jan  1 01:00:06 eros kern.info kernel: All bugs added by David S. Miller <davem@redhat.com>
Jan  1 01:00:06 eros kern.notice kernel: Registering the dns_resolver key type
Jan  1 01:00:06 eros kern.info kernel: Northstar brcmnand NAND Flash Controller driver, Version 0.1 (c) Broadcom Inc. 2012
Jan  1 01:00:06 eros kern.info kernel: NAND device: Manufacturer ID: 0xc2, Chip ID: 0xf1 (Macronix NAND 128MiB 3,3V 8-bit)
Jan  1 01:00:06 eros kern.warn kernel: Spare area=64 eccbytes 56, ecc bytes located at:
Jan  1 01:00:06 eros kern.warn kernel:  2 3 4 5 6 7 8 9 10 11 12 13 14 15 18 19 20 21 22 23 24 25 26 27 28 29 30 31 34 35 36 37 38 39 40 41 42 43 44 45 46 47 50 51 52 53 54 55 56 57 58 59 60 61 62 63
Jan  1 01:00:06 eros kern.warn kernel: Available 7 bytes at (off,len):
Jan  1 01:00:06 eros kern.warn kernel: (1,1) (16,2) (32,2) (48,2) (0,0) (0,0) (0,0) (0,0) 
Jan  1 01:00:06 eros kern.info kernel: Scanning device for bad blocks
Jan  1 01:00:06 eros kern.warn kernel: Bad eraseblock 58 at 0x000000740000
Jan  1 01:00:06 eros kern.warn kernel: Options: NO_AUTOINCR,NO_READRDY,
Jan  1 01:00:06 eros kern.notice kernel: Creating 1 MTD partitions on "brcmnand":
Jan  1 01:00:06 eros kern.notice kernel: 0x000002680000-0x000008000000 : "brcmnand"
Jan  1 01:00:06 eros kern.warn kernel: VFS: Mounted root (squashfs filesystem) readonly on device 31:3.
Jan  1 01:00:06 eros kern.info kernel: devtmpfs: mounted
Jan  1 01:00:06 eros kern.info kernel: Freeing init memory: 208K
Jan  1 01:00:06 eros kern.warn kernel: emf: module license 'Proprietary' taints kernel.
Jan  1 01:00:06 eros kern.warn kernel: Disabling lock debugging due to kernel taint
Jan  1 01:00:06 eros kern.warn kernel: et_module_init: passivemode set to 0x0
Jan  1 01:00:06 eros kern.warn kernel: et_module_init: txworkq set to 0x0
Jan  1 01:00:06 eros kern.warn kernel: et_module_init: et_txq_thresh set to 0xce4
Jan  1 01:00:06 eros kern.warn kernel: et_module_init: et_rxlazy_timeout set to 0x3e8
Jan  1 01:00:06 eros kern.warn kernel: et_module_init: et_rxlazy_framecnt set to 0x20
Jan  1 01:00:06 eros kern.warn kernel: fwd0: Broadcom BCM47XX 10/100/1000 Mbps Ethernet Controller 7.14.43.40 (r527781)
Jan  1 01:00:06 eros kern.warn kernel: eth0: Broadcom BCM47XX 10/100/1000 Mbps Ethernet Controller 7.14.43.40 (r527781)
Jan  1 01:00:06 eros kern.warn kernel: PCI_PROBE:  bus 1, slot 0,vendor 14E4, device AA52(good PCI location)
Jan  1 01:00:06 eros kern.warn kernel: PCI: Enabling device 0001:01:00.0 (0140 -> 0142)
Jan  1 01:00:06 eros kern.warn kernel: dhd_attach(): thread:dhd_watchdog_thread:2fb started
Jan  1 01:00:06 eros kern.warn kernel: Dongle Host Driver, version 1.194.33 (r526004)
Jan  1 01:00:06 eros kern.warn kernel: Compiled in drivers/net/wireless/bcmdhd on Jan 12 2023 at 10:15:07
Jan  1 01:00:06 eros kern.warn kernel: Register interface [eth1]  MAC: 00:90:4c:11:22:33
Jan  1 01:00:06 eros kern.warn kernel: mac: 6 
Jan  1 01:00:06 eros kern.warn kernel: e8 fc af f6 ca fb 
Jan  1 01:00:06 eros kern.warn kernel: PCI_PROBE:  bus 3, slot 0,vendor 14E4, device AA52(good PCI location)
Jan  1 01:00:06 eros kern.warn kernel: PCI: Enabling device 0002:03:00.0 (0140 -> 0142)
Jan  1 01:00:06 eros kern.warn kernel: dhd_attach(): thread:dhd_watchdog_thread:2ff started
Jan  1 01:00:06 eros kern.warn kernel: Dongle Host Driver, version 1.194.33 (r526004)
Jan  1 01:00:06 eros kern.warn kernel: Compiled in drivers/net/wireless/bcmdhd on Jan 12 2023 at 10:15:07
Jan  1 01:00:06 eros kern.warn kernel: Register interface [eth2]  MAC: 00:90:4c:11:22:33
Jan  1 01:00:06 eros kern.warn kernel: mac: 6 
Jan  1 01:00:06 eros kern.warn kernel: e8 fc af f6 ca f7 
Jan  1 01:00:06 eros kern.warn kernel: PCI_PROBE:  bus 4, slot 0,vendor 14E4, device AA52(good PCI location)
Jan  1 01:00:06 eros kern.warn kernel: PCI: Enabling device 0002:04:00.0 (0140 -> 0142)
Jan  1 01:00:06 eros kern.warn kernel: dhd_attach(): thread:dhd_watchdog_thread:303 started
Jan  1 01:00:06 eros kern.warn kernel: Dongle Host Driver, version 1.194.33 (r526004)
Jan  1 01:00:06 eros kern.warn kernel: Compiled in drivers/net/wireless/bcmdhd on Jan 12 2023 at 10:15:07
Jan  1 01:00:06 eros kern.warn kernel: Register interface [eth3]  MAC: 00:90:4c:11:22:33
Jan  1 01:00:06 eros kern.warn kernel: mac: 6 
Jan  1 01:00:06 eros kern.warn kernel: e8 fc af f6 ca ff 
Jan  1 01:00:06 eros kern.info kernel: usbcore: registered new interface driver usbfs
Jan  1 01:00:06 eros kern.info kernel: usbcore: registered new interface driver hub
Jan  1 01:00:06 eros kern.info kernel: usbcore: registered new device driver usb
Jan  1 01:00:06 eros kern.notice kernel: SCSI subsystem initialized
Jan  1 01:00:06 eros kern.warn kernel: csw_retry 100
Jan  1 01:00:06 eros kern.info kernel: Initializing USB Mass Storage driver...
Jan  1 01:00:06 eros kern.info kernel: usbcore: registered new interface driver usb-storage
Jan  1 01:00:06 eros kern.info kernel: USB Mass Storage support registered.
Jan  1 01:00:06 eros kern.info kernel: ehci_hcd: USB 2.0 'Enhanced' Host Controller (EHCI) Driver
Jan  1 01:00:06 eros kern.info kernel: ehci_hcd 0000:00:0b.1: EHCI Host Controller
Jan  1 01:00:06 eros kern.info kernel: ehci_hcd 0000:00:0b.1: new USB bus registered, assigned bus number 1
Jan  1 01:00:06 eros kern.info kernel: ehci_hcd 0000:00:0b.1: irq 111, io mem 0x18021000
Jan  1 01:00:06 eros kern.info kernel: ehci_hcd 0000:00:0b.1: USB 0.0 started, EHCI 1.00
Jan  1 01:00:06 eros kern.info kernel: hub 1-0:1.0: USB hub found
Jan  1 01:00:06 eros kern.info kernel: hub 1-0:1.0: 2 ports detected
Jan  1 01:00:06 eros kern.info kernel: usb 1-2: new high speed USB device using ehci_hcd and address 2
Jan  1 01:00:06 eros kern.info kernel: scsi0 : usb-storage 1-2:1.0
Jan  1 01:00:06 eros kern.info kernel: device vlan10 entered promiscuous mode
Jan  1 01:00:06 eros kern.info kernel: device eth0 entered promiscuous mode
Jan  1 01:00:07 eros kern.info kernel: device eth1 entered promiscuous mode
Jan  1 01:00:07 eros kern.info kernel: device eth2 entered promiscuous mode
Jan  1 01:00:07 eros kern.info kernel: device eth3 entered promiscuous mode
Jan  1 01:00:07 eros kern.info kernel: br0: port 4(eth3) entering forwarding state
Jan  1 01:00:07 eros kern.info kernel: br0: port 4(eth3) entering forwarding state
Jan  1 01:00:07 eros kern.info kernel: br0: port 3(eth2) entering forwarding state
Jan  1 01:00:07 eros kern.info kernel: br0: port 3(eth2) entering forwarding state
Jan  1 01:00:07 eros kern.info kernel: br0: port 2(eth1) entering forwarding state
Jan  1 01:00:07 eros kern.info kernel: br0: port 2(eth1) entering forwarding state
Jan  1 01:00:07 eros kern.info kernel: br0: port 1(vlan10) entering forwarding state
Jan  1 01:00:07 eros kern.info kernel: br0: port 1(vlan10) entering forwarding state
Jan  1 01:00:07 eros user.info preinit[1]: telnetd is started
Jan  1 01:00:07 eros daemon.notice haveged: haveged starting up
Jan  1 01:00:07 eros kern.notice kernel: scsi 0:0:0:0: Direct-Access     OCZ      ATV              1100 PQ: 0 ANSI: 0 CCS
Jan  1 01:00:07 eros kern.notice kernel: sd 0:0:0:0: [sda] 15663104 512-byte logical blocks: (8.01 GB/7.46 GiB)
Jan  1 01:00:07 eros kern.notice kernel: sd 0:0:0:0: [sda] Write Protect is off
Jan  1 01:00:07 eros kern.debug kernel: sd 0:0:0:0: [sda] Mode Sense: 43 00 00 00
Jan  1 01:00:07 eros kern.err kernel: sd 0:0:0:0: [sda] Assuming drive cache: write through
Jan  1 01:00:07 eros kern.err kernel: sd 0:0:0:0: [sda] Assuming drive cache: write through
Jan  1 01:00:07 eros kern.info kernel:  sda: sda1
Jan  1 01:00:07 eros kern.err kernel: sd 0:0:0:0: [sda] Assuming drive cache: write through
Jan  1 01:00:07 eros kern.notice kernel: sd 0:0:0:0: [sda] Attached SCSI removable disk
Jan  1 01:00:07 eros authpriv.info dropbear[960]: Running in background
Jan  1 01:00:07 eros user.info hotplug[954]: USB ext4 fs at /dev/sda1 mounted on /tmp/mnt/sda1
Jan  1 01:00:07 eros kern.info kernel: EXT4-fs (sda1): mounted filesystem with ordered data mode. Opts: 
Jan  1 01:00:07 eros daemon.info dnsmasq[966]: started, version 2.92rc3 cachesize 4096
Jan  1 01:00:07 eros daemon.info dnsmasq[966]: compile time options: IPv6 GNU-getopt no-RTC no-DBus no-UBus no-i18n no-IDN DHCP DHCPv6 no-Lua TFTP no-conntrack ipset no-nftset Tomato-helper auth DNSSEC no-ID loop-detect inotify dumpfile
Jan  1 01:00:07 eros daemon.info dnsmasq[966]: asynchronous logging enabled, queue limit is 5 messages
Jan  1 01:00:07 eros daemon.info dnsmasq-dhcp[966]: DHCP, IP range 20.30.40.2 -- 20.30.40.14, lease time 1d
Jan  1 01:00:07 eros daemon.info dnsmasq[966]: read /etc/hosts - 6 names
Jan  1 01:00:07 eros daemon.info dnsmasq[966]: read /etc/hosts.dnsmasq - 10 names
Jan  1 01:00:09 eros user.info preinit[1]: httpd is started
Jan  1 01:00:09 eros user.info preinit[1]: starting rstats
Jan  1 01:00:09 eros user.info preinit[1]: wireless band steering is stopped
Jan  1 01:00:09 eros user.info preinit[1]: wireless band steering disabled
Jan  1 01:00:09 eros user.info preinit[1]: wireless roaming assistant is stopped
Jan  1 01:00:10 eros user.info preinit[1]: irqbalance is started
Jan  1 01:00:10 eros user.info preinit[1]: MultiWAN: MWAN is 1 (max 4)
Jan  1 01:00:15 eros user.info preinit[1]: Netgear R8000: FreshTomato 2025.5 K26ARM7 USB VPN-64K
Jan  1 01:18:07 eros daemon.info dnsmasq-dhcp[966]: DHCPRELEASE(br0) 20.30.40.5 d0:17:c2:3d:7e:61 unknown lease
Jan  1 01:18:18 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  1 01:18:18 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 01:18:18 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 01:18:18 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  1 02:00:00 eros syslog.info root: -- MARK --
Jan  1 02:21:22 eros daemon.info dnsmasq-dhcp[966]: DHCPRELEASE(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 02:21:32 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  1 02:21:32 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 02:21:33 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 02:21:33 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  1 03:00:00 eros syslog.info root: -- MARK --
Jan  1 03:15:27 eros daemon.warn httpd[5561]: invalid ID '' from 20.30.40.5 for /wwansignal.cgi
Jan  1 03:15:29 eros daemon.warn httpd[5563]: invalid ID '' from 20.30.40.5 for /dhcpc.cgi
Jan  1 03:16:33 eros daemon.warn httpd[5690]: invalid ID '' from 20.30.40.5 for /vpn/ClientConfig.tgz
Jan  1 03:17:36 eros daemon.warn httpd[5788]: invalid ID '' from 20.30.40.5 for /resolve.cgi
Jan  1 04:00:00 eros syslog.info root: -- MARK --
Jan  1 05:00:00 eros syslog.info root: -- MARK --
Jan  1 06:00:00 eros syslog.info root: -- MARK --
Jan  1 07:00:00 eros syslog.info root: -- MARK --
Jan  1 08:00:00 eros syslog.info root: -- MARK --
Jan  1 09:00:00 eros syslog.info root: -- MARK --
Jan  1 10:00:00 eros syslog.info root: -- MARK --
Jan  1 11:00:00 eros syslog.info root: -- MARK --
Jan  1 12:00:00 eros syslog.info root: -- MARK --
Jan  1 13:00:00 eros syslog.info root: -- MARK --
Jan  1 14:00:00 eros syslog.info root: -- MARK --
Jan  1 14:21:40 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 14:21:40 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  1 14:29:09 eros daemon.info dnsmasq-dhcp[966]: DHCPRELEASE(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 14:29:19 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  1 14:29:19 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 14:29:19 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 14:29:19 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  1 14:38:51 eros daemon.info dnsmasq-dhcp[966]: DHCPRELEASE(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 14:39:02 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  1 14:39:02 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 14:39:02 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 14:39:02 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  1 14:39:32 eros daemon.info dnsmasq-dhcp[966]: DHCPRELEASE(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 14:39:43 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  1 14:39:43 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 14:39:43 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  1 14:39:43 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  1 15:00:00 eros syslog.info root: -- MARK --
Jan  1 16:00:00 eros syslog.info root: -- MARK --
Jan  1 17:00:00 eros syslog.info root: -- MARK --
Jan  1 18:00:00 eros syslog.info root: -- MARK --
Jan  1 19:00:00 eros syslog.info root: -- MARK --
Jan  1 20:00:00 eros syslog.info root: -- MARK --
Jan  1 21:00:00 eros syslog.info root: -- MARK --
Jan  1 22:00:00 eros syslog.info root: -- MARK --
Jan  1 23:00:00 eros syslog.info root: -- MARK --
Jan  2 00:00:00 eros syslog.info root: -- MARK --
Jan  2 01:00:00 eros syslog.info root: -- MARK --
Jan  2 02:00:00 eros syslog.info root: -- MARK --
Jan  2 02:39:57 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  2 02:39:57 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  2 03:00:00 eros syslog.info root: -- MARK --
Jan  2 04:00:00 eros syslog.info root: -- MARK --
Jan  2 05:00:00 eros syslog.info root: -- MARK --
Jan  2 06:00:00 eros syslog.info root: -- MARK --
Jan  2 07:00:00 eros syslog.info root: -- MARK --
Jan  2 08:00:00 eros syslog.info root: -- MARK --
Jan  2 09:00:00 eros syslog.info root: -- MARK --
Jan  2 10:00:00 eros syslog.info root: -- MARK --
Jan  2 11:00:00 eros syslog.info root: -- MARK --
Jan  2 12:00:00 eros syslog.info root: -- MARK --
Jan  2 13:00:00 eros syslog.info root: -- MARK --
Jan  2 14:00:00 eros syslog.info root: -- MARK --
Jan  2 14:39:57 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  2 14:39:57 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  2 15:00:00 eros syslog.info root: -- MARK --
Jan  2 16:00:00 eros syslog.info root: -- MARK --
Jan  2 17:00:00 eros syslog.info root: -- MARK --
Jan  2 18:00:00 eros syslog.info root: -- MARK --
Jan  2 19:00:00 eros syslog.info root: -- MARK --
Jan  2 20:00:00 eros syslog.info root: -- MARK --
Jan  2 21:00:00 eros syslog.info root: -- MARK --
Jan  2 21:07:05 eros authpriv.info dropbear[3113]: Child connection from 20.30.40.5:33662
Jan  2 21:07:13 eros authpriv.notice dropbear[3113]: Password auth succeeded for 'root' from 20.30.40.5:33662
Jan  2 22:00:00 eros syslog.info root: -- MARK --
Jan  2 23:00:00 eros syslog.info root: -- MARK --
Jan  3 00:00:00 eros syslog.info root: -- MARK --
Jan  3 00:14:18 eros authpriv.info dropbear[3113]: Exit (root) from <20.30.40.5:33662>: Disconnect received
Jan  3 01:00:00 eros syslog.info root: -- MARK --
Jan  3 02:00:00 eros syslog.info root: -- MARK --
Jan  3 02:39:56 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  3 02:39:56 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  3 03:00:00 eros syslog.info root: -- MARK --
Jan  3 04:00:00 eros syslog.info root: -- MARK --
Jan  3 05:00:00 eros syslog.info root: -- MARK --
Jan  3 06:00:00 eros syslog.info root: -- MARK --
Jan  3 07:00:00 eros syslog.info root: -- MARK --
Jan  3 08:00:00 eros syslog.info root: -- MARK --
Jan  3 09:00:00 eros syslog.info root: -- MARK --
Jan  3 10:00:00 eros syslog.info root: -- MARK --
Jan  3 11:00:00 eros syslog.info root: -- MARK --
Jan  3 12:00:00 eros syslog.info root: -- MARK --
Jan  3 13:00:00 eros syslog.info root: -- MARK --
Jan  3 14:00:00 eros syslog.info root: -- MARK --
Jan  3 14:39:56 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  3 14:39:56 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  3 15:00:00 eros syslog.info root: -- MARK --
Jan  3 16:00:00 eros syslog.info root: -- MARK --
Jan  3 17:00:00 eros syslog.info root: -- MARK --
Jan  3 18:00:00 eros syslog.info root: -- MARK --
Jan  3 19:00:00 eros syslog.info root: -- MARK --
Jan  3 20:00:00 eros syslog.info root: -- MARK --
Jan  3 21:00:00 eros syslog.info root: -- MARK --
Jan  3 22:00:00 eros syslog.info root: -- MARK --
Jan  3 23:00:00 eros syslog.info root: -- MARK --
Jan  3 23:42:32 eros daemon.warn httpd[20763]: invalid ID '' from 20.30.40.5 for /wwansignal.cgi
Jan  3 23:43:18 eros daemon.warn httpd[20860]: invalid ID '' from 20.30.40.5 for /usbcmd.cgi
Jan  3 23:44:17 eros daemon.warn httpd[20935]: invalid ID '' from 20.30.40.5 for /tomato.cgi
Jan  4 00:00:00 eros syslog.info root: -- MARK --
Jan  4 00:40:42 eros daemon.warn httpd[21317]: invalid ID '' from 20.30.40.5 for /wwansignal.cgi
Jan  4 00:40:48 eros daemon.warn httpd[21324]: invalid ID '' from 20.30.40.5 for /dhcpd.cgi
Jan  4 00:41:59 eros daemon.warn httpd[21480]: invalid ID '' from 20.30.40.5 for /wwansignal.cgi
Jan  4 01:00:00 eros syslog.info root: -- MARK --
Jan  4 02:00:00 eros syslog.info root: -- MARK --
Jan  4 02:39:56 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  4 02:39:56 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  4 03:00:01 eros syslog.info root: -- MARK --
Jan  4 04:00:00 eros syslog.info root: -- MARK --
Jan  4 05:00:00 eros syslog.info root: -- MARK --
Jan  4 06:00:00 eros syslog.info root: -- MARK --
Jan  4 07:00:00 eros syslog.info root: -- MARK --
Jan  4 08:00:00 eros syslog.info root: -- MARK --
Jan  4 09:00:00 eros syslog.info root: -- MARK --
Jan  4 10:00:00 eros syslog.info root: -- MARK --
Jan  4 11:00:00 eros syslog.info root: -- MARK --
Jan  4 12:00:00 eros syslog.info root: -- MARK --
Jan  4 13:00:00 eros syslog.info root: -- MARK --
Jan  4 14:00:00 eros syslog.info root: -- MARK --
Jan  4 14:01:29 eros daemon.warn httpd[23452]: invalid ID '' from 20.30.40.5 for /wwansignal.cgi
Jan  4 14:01:53 eros daemon.warn httpd[23496]: invalid ID '' from 20.30.40.5 for /ping.cgi
Jan  4 14:02:58 eros daemon.warn httpd[23615]: invalid ID '' from 20.30.40.5 for /wwansignal.cgi
Jan  4 14:39:55 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  4 14:39:55 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  4 15:00:00 eros syslog.info root: -- MARK --
Jan  4 16:00:00 eros syslog.info root: -- MARK --
Jan  4 16:28:28 eros daemon.warn httpd[1191]: invalid ID '' from 20.30.40.5 for /wwansignal.cgi
Jan  4 16:29:04 eros daemon.warn httpd[1528]: invalid ID '' from 20.30.40.5 for /usbcmd.cgi
Jan  4 17:00:00 eros syslog.info root: -- MARK --
Jan  4 18:00:00 eros syslog.info root: -- MARK --
Jan  4 19:00:00 eros syslog.info root: -- MARK --
Jan  4 19:15:53 eros daemon.warn httpd[4098]: invalid ID '' from 20.30.40.5 for /wwansignal.cgi
Jan  4 19:16:36 eros daemon.warn httpd[4469]: invalid ID '' from 20.30.40.5 for /expct.cgi
Jan  4 19:17:53 eros daemon.warn httpd[5062]: invalid ID '' from 20.30.40.5 for /wwansignal.cgi
Jan  4 20:00:00 eros syslog.info root: -- MARK --
Jan  4 21:00:00 eros syslog.info root: -- MARK --
Jan  4 22:00:00 eros syslog.info root: -- MARK --
Jan  4 23:00:00 eros syslog.info root: -- MARK --
Jan  5 00:00:00 eros syslog.info root: -- MARK --
Jan  5 01:00:00 eros syslog.info root: -- MARK --
Jan  5 02:00:00 eros syslog.info root: -- MARK --
Jan  5 02:39:55 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  5 02:39:55 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  5 03:00:00 eros syslog.info root: -- MARK --
Jan  5 04:00:00 eros syslog.info root: -- MARK --
Jan  5 05:00:00 eros syslog.info root: -- MARK --
Jan  5 06:00:00 eros syslog.info root: -- MARK --
Jan  5 07:00:00 eros syslog.info root: -- MARK --
Jan  5 08:00:00 eros syslog.info root: -- MARK --
Jan  5 09:00:00 eros syslog.info root: -- MARK --
Jan  5 10:00:00 eros syslog.info root: -- MARK --
Jan  5 11:00:00 eros syslog.info root: -- MARK --
Jan  5 12:00:00 eros syslog.info root: -- MARK --
Jan  5 13:00:00 eros syslog.info root: -- MARK --
Jan  5 14:00:00 eros syslog.info root: -- MARK --
Jan  5 14:39:55 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  5 14:39:55 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  5 15:00:00 eros syslog.info root: -- MARK --
Jan  5 16:00:00 eros syslog.info root: -- MARK --
Jan  5 17:00:00 eros syslog.info root: -- MARK --
Jan  5 18:00:00 eros syslog.info root: -- MARK --
Jan  5 19:00:00 eros syslog.info root: -- MARK --
Jan  5 20:00:00 eros syslog.info root: -- MARK --
Jan  5 21:00:00 eros syslog.info root: -- MARK --
Jan  5 22:00:00 eros syslog.info root: -- MARK --
Jan  5 23:00:00 eros syslog.info root: -- MARK --
Jan  6 00:00:00 eros syslog.info root: -- MARK --
Jan  6 01:00:00 eros syslog.info root: -- MARK --
Jan  6 01:14:29 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  6 01:14:29 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  6 01:14:29 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  6 01:14:29 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  6 02:00:00 eros syslog.info root: -- MARK --
Jan  6 03:00:00 eros syslog.info root: -- MARK --
Jan  6 03:01:02 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  6 03:01:02 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  6 03:01:02 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  6 03:01:02 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  6 03:24:56 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  6 03:24:56 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  6 03:24:56 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  6 03:24:56 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  6 04:00:00 eros syslog.info root: -- MARK --
Jan  6 05:00:00 eros syslog.info root: -- MARK --
Jan  6 06:00:00 eros syslog.info root: -- MARK --
Jan  6 07:00:00 eros syslog.info root: -- MARK --
Jan  6 08:00:00 eros syslog.info root: -- MARK --
Jan  6 09:00:00 eros syslog.info root: -- MARK --
Jan  6 10:00:00 eros syslog.info root: -- MARK --
Jan  6 11:00:00 eros syslog.info root: -- MARK --
Jan  6 12:00:00 eros syslog.info root: -- MARK --
Jan  6 13:00:00 eros syslog.info root: -- MARK --
Jan  6 14:00:00 eros syslog.info root: -- MARK --
Jan  6 15:00:00 eros syslog.info root: -- MARK --
Jan  6 15:25:06 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  6 15:25:06 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  6 16:00:00 eros syslog.info root: -- MARK --
Jan  6 17:00:00 eros syslog.info root: -- MARK --
Jan  6 18:00:00 eros syslog.info root: -- MARK --
Jan  6 19:00:00 eros syslog.info root: -- MARK --
Jan  6 20:00:00 eros syslog.info root: -- MARK --
Jan  6 21:00:00 eros syslog.info root: -- MARK --
Jan  6 22:00:00 eros syslog.info root: -- MARK --
Jan  6 23:00:00 eros syslog.info root: -- MARK --
Jan  7 00:00:00 eros syslog.info root: -- MARK --
Jan  7 01:00:00 eros syslog.info root: -- MARK --
Jan  7 02:00:00 eros syslog.info root: -- MARK --
Jan  7 03:00:00 eros syslog.info root: -- MARK --
Jan  7 03:25:05 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  7 03:25:05 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  7 04:00:00 eros syslog.info root: -- MARK --
Jan  7 05:00:00 eros syslog.info root: -- MARK --
Jan  7 06:00:00 eros syslog.info root: -- MARK --
Jan  7 07:00:00 eros syslog.info root: -- MARK --
Jan  7 08:00:00 eros syslog.info root: -- MARK --
Jan  7 09:00:00 eros syslog.info root: -- MARK --
Jan  7 10:00:00 eros syslog.info root: -- MARK --
Jan  7 11:00:00 eros syslog.info root: -- MARK --
Jan  7 12:00:00 eros syslog.info root: -- MARK --
Jan  7 12:46:22 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  7 12:46:22 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  7 12:46:23 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  7 12:46:23 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  7 13:00:00 eros syslog.info root: -- MARK --
Jan  7 13:41:32 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  7 13:41:32 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  7 13:41:32 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  7 13:41:32 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  7 14:00:00 eros syslog.info root: -- MARK --
Jan  7 15:00:00 eros syslog.info root: -- MARK --
Jan  7 16:00:00 eros syslog.info root: -- MARK --
Jan  7 17:00:00 eros syslog.info root: -- MARK --
Jan  7 18:00:00 eros syslog.info root: -- MARK --
Jan  7 19:00:00 eros syslog.info root: -- MARK --
Jan  7 20:00:00 eros syslog.info root: -- MARK --
Jan  7 21:00:00 eros syslog.info root: -- MARK --
Jan  7 22:00:00 eros syslog.info root: -- MARK --
Jan  7 23:00:00 eros syslog.info root: -- MARK --
Jan  8 00:00:00 eros syslog.info root: -- MARK --
Jan  8 01:00:00 eros syslog.info root: -- MARK --
Jan  8 01:41:43 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  8 01:41:43 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  8 02:00:00 eros syslog.info root: -- MARK --
Jan  8 03:00:00 eros syslog.info root: -- MARK --
Jan  8 04:00:00 eros syslog.info root: -- MARK --
Jan  8 05:00:00 eros syslog.info root: -- MARK --
Jan  8 06:00:00 eros syslog.info root: -- MARK --
Jan  8 07:00:00 eros syslog.info root: -- MARK --
Jan  8 08:00:00 eros syslog.info root: -- MARK --
Jan  8 09:00:00 eros syslog.info root: -- MARK --
Jan  8 10:00:00 eros syslog.info root: -- MARK --
Jan  8 11:00:00 eros syslog.info root: -- MARK --
Jan  8 12:00:00 eros syslog.info root: -- MARK --
Jan  8 13:00:00 eros syslog.info root: -- MARK --
Jan  8 13:41:43 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  8 13:41:43 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  8 14:00:00 eros syslog.info root: -- MARK --
Jan  8 15:00:00 eros syslog.info root: -- MARK --
Jan  8 16:00:00 eros syslog.info root: -- MARK --
Jan  8 17:00:00 eros syslog.info root: -- MARK --
Jan  8 18:00:00 eros syslog.info root: -- MARK --
Jan  8 19:00:00 eros syslog.info root: -- MARK --
Jan  8 20:00:00 eros syslog.info root: -- MARK --
Jan  8 21:00:00 eros syslog.info root: -- MARK --
Jan  8 22:00:00 eros syslog.info root: -- MARK --
Jan  8 23:00:00 eros syslog.info root: -- MARK --
Jan  9 00:00:00 eros syslog.info root: -- MARK --
Jan  9 01:00:00 eros syslog.info root: -- MARK --
Jan  9 01:41:43 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  9 01:41:43 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  9 02:00:00 eros syslog.info root: -- MARK --
Jan  9 03:00:00 eros syslog.info root: -- MARK --
Jan  9 04:00:00 eros syslog.info root: -- MARK --
Jan  9 05:00:00 eros syslog.info root: -- MARK --
Jan  9 06:00:00 eros syslog.info root: -- MARK --
Jan  9 07:00:00 eros syslog.info root: -- MARK --
Jan  9 08:00:00 eros syslog.info root: -- MARK --
Jan  9 09:00:00 eros syslog.info root: -- MARK --
Jan  9 10:00:00 eros syslog.info root: -- MARK --
Jan  9 11:00:00 eros syslog.info root: -- MARK --
Jan  9 12:00:00 eros syslog.info root: -- MARK --
Jan  9 13:00:00 eros syslog.info root: -- MARK --
Jan  9 13:41:42 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  9 13:41:42 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  9 14:00:00 eros syslog.info root: -- MARK --
Jan  9 15:00:00 eros syslog.info root: -- MARK --
Jan  9 15:29:08 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  9 15:29:08 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  9 15:29:08 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  9 15:29:08 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  9 15:33:17 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  9 15:33:17 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  9 15:33:17 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  9 15:33:17 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  9 16:00:00 eros syslog.info root: -- MARK --
Jan  9 17:00:00 eros syslog.info root: -- MARK --
Jan  9 18:00:00 eros syslog.info root: -- MARK --
Jan  9 19:00:00 eros syslog.info root: -- MARK --
Jan  9 20:00:00 eros syslog.info root: -- MARK --
Jan  9 20:35:55 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  9 20:35:55 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  9 20:35:55 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  9 20:35:55 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  9 20:39:10 eros daemon.info dnsmasq-dhcp[966]: DHCPDISCOVER(br0) d0:17:c2:3d:7e:61 
Jan  9 20:39:10 eros daemon.info dnsmasq-dhcp[966]: DHCPOFFER(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  9 20:39:10 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan  9 20:39:10 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan  9 21:00:00 eros syslog.info root: -- MARK --
Jan  9 22:00:00 eros syslog.info root: -- MARK --
Jan  9 23:00:00 eros syslog.info root: -- MARK --
Jan 10 00:00:00 eros syslog.info root: -- MARK --
Jan 10 00:38:38 eros daemon.warn httpd[23362]: invalid ID '' from 20.30.40.5 for /vpn/ClientConfig.tgz
Jan 10 00:39:02 eros daemon.warn httpd[23386]: invalid ID '' from 20.30.40.5 for /vpn/ClientConfig.tgz
Jan 10 01:00:00 eros syslog.info root: -- MARK --
Jan 10 02:00:00 eros syslog.info root: -- MARK --
Jan 10 03:00:00 eros syslog.info root: -- MARK --
Jan 10 04:00:00 eros syslog.info root: -- MARK --
Jan 10 05:00:00 eros syslog.info root: -- MARK --
Jan 10 06:00:00 eros syslog.info root: -- MARK --
Jan 10 07:00:00 eros syslog.info root: -- MARK --
Jan 10 08:00:00 eros syslog.info root: -- MARK --
Jan 10 08:39:21 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan 10 08:39:21 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan 10 09:00:00 eros syslog.info root: -- MARK --
Jan 10 10:00:00 eros syslog.info root: -- MARK --
Jan 10 11:00:00 eros syslog.info root: -- MARK --
Jan 10 12:00:00 eros syslog.info root: -- MARK --
Jan 10 13:00:00 eros syslog.info root: -- MARK --
Jan 10 14:00:00 eros syslog.info root: -- MARK --
Jan 10 15:00:00 eros syslog.info root: -- MARK --
Jan 10 16:00:00 eros syslog.info root: -- MARK --
Jan 10 17:00:00 eros syslog.info root: -- MARK --
Jan 10 18:00:00 eros syslog.info root: -- MARK --
Jan 10 19:00:00 eros syslog.info root: -- MARK --
Jan 10 20:00:00 eros syslog.info root: -- MARK --
Jan 10 20:22:30 eros daemon.warn httpd[26126]: invalid ID '' from 20.30.40.5 for /vpn/ClientConfig.tgz
Jan 10 20:22:54 eros daemon.warn httpd[26151]: invalid ID '' from 20.30.40.5 for /vpn/ClientConfig.tgz
Jan 10 20:39:21 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan 10 20:39:21 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan 10 20:55:06 eros daemon.warn httpd[26465]: invalid ID '' from 20.30.40.5 for /vpn/ClientConfig.tgz
Jan 10 20:56:03 eros daemon.warn httpd[26502]: invalid ID '' from 20.30.40.5 for /vpn/ClientConfig.tgz
Jan 10 21:00:00 eros syslog.info root: -- MARK --
Jan 10 22:00:00 eros syslog.info root: -- MARK --
Jan 10 23:00:00 eros syslog.info root: -- MARK --
Jan 11 00:00:00 eros syslog.info root: -- MARK --
Jan 11 01:00:00 eros syslog.info root: -- MARK --
Jan 11 02:00:00 eros syslog.info root: -- MARK --
Jan 11 03:00:00 eros syslog.info root: -- MARK --
Jan 11 04:00:00 eros syslog.info root: -- MARK --
Jan 11 05:00:00 eros syslog.info root: -- MARK --
Jan 11 06:00:00 eros syslog.info root: -- MARK --
Jan 11 07:00:00 eros syslog.info root: -- MARK --
Jan 11 08:00:00 eros syslog.info root: -- MARK --
Jan 11 08:39:20 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan 11 08:39:20 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan 11 09:00:00 eros syslog.info root: -- MARK --
Jan 11 10:00:00 eros syslog.info root: -- MARK --
Jan 11 11:00:00 eros syslog.info root: -- MARK --
Jan 11 12:00:00 eros syslog.info root: -- MARK --
Jan 11 13:00:00 eros syslog.info root: -- MARK --
Jan 11 14:00:00 eros syslog.info root: -- MARK --
Jan 11 15:00:00 eros syslog.info root: -- MARK --
Jan 11 16:00:00 eros syslog.info root: -- MARK --
Jan 11 17:00:00 eros syslog.info root: -- MARK --
Jan 11 18:00:00 eros syslog.info root: -- MARK --
Jan 11 19:00:00 eros syslog.info root: -- MARK --
Jan 11 20:00:00 eros syslog.info root: -- MARK --
Jan 11 20:39:20 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan 11 20:39:20 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan 11 21:00:00 eros syslog.info root: -- MARK --
Jan 11 22:00:00 eros syslog.info root: -- MARK --
Jan 11 23:00:00 eros syslog.info root: -- MARK --
Jan 12 00:00:00 eros syslog.info root: -- MARK --
Jan 12 01:00:00 eros syslog.info root: -- MARK --
Jan 12 02:00:00 eros syslog.info root: -- MARK --
Jan 12 03:00:00 eros syslog.info root: -- MARK --
Jan 12 04:00:00 eros syslog.info root: -- MARK --
Jan 12 05:00:00 eros syslog.info root: -- MARK --
Jan 12 06:00:00 eros syslog.info root: -- MARK --
Jan 12 07:00:00 eros syslog.info root: -- MARK --
Jan 12 08:00:00 eros syslog.info root: -- MARK --
Jan 12 08:39:20 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan 12 08:39:20 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan 12 09:00:00 eros syslog.info root: -- MARK --
Jan 12 10:00:00 eros syslog.info root: -- MARK --
Jan 12 11:00:00 eros syslog.info root: -- MARK --
Jan 12 12:00:00 eros syslog.info root: -- MARK --
Jan 12 13:00:00 eros syslog.info root: -- MARK --
Jan 12 13:30:05 eros authpriv.info dropbear[31629]: Child connection from 20.30.40.5:36670
Jan 12 13:30:05 eros authpriv.warn dropbear[31629]: Login attempt for nonexistent user from 20.30.40.5:36670
Jan 12 13:30:15 eros authpriv.info dropbear[31629]: Exit before auth from <20.30.40.5:36670>: Exited normally
Jan 12 13:30:20 eros authpriv.info dropbear[31630]: Child connection from 20.30.40.5:35684
Jan 12 13:30:27 eros authpriv.notice dropbear[31630]: Password auth succeeded for 'root' from 20.30.40.5:35684
Jan 12 13:50:11 eros daemon.warn httpd[31760]: invalid ID '' from 20.30.40.1 for /update.cgi
Jan 12 14:00:00 eros syslog.info root: -- MARK --
Jan 12 14:03:32 eros daemon.warn httpd[31820]: login ' root' failed (GUI) from 20.30.40.1:80
Jan 12 14:05:03 eros daemon.warn httpd[31829]: invalid ID 'TIDdc019bffd35ef210' from 20.30.40.5 for /update.cgi
Jan 12 14:05:04 eros daemon.warn httpd[31831]: invalid ID 'TIDdc019bffd35ef210' from 20.30.40.5 for /update.cgi
Jan 12 14:05:30 eros authpriv.info dropbear[31630]: Exit (root) from <20.30.40.5:35684>: Disconnect received
Jan 12 14:06:09 eros daemon.warn httpd[31854]: invalid ID '' from 20.30.40.5 for /update.cgi
Jan 12 14:08:18 eros authpriv.info dropbear[31859]: Child connection from 20.30.40.5:45922
Jan 12 14:08:23 eros authpriv.notice dropbear[31859]: Password auth succeeded for 'root' from 20.30.40.5:45922
Jan 12 14:09:24 eros daemon.warn httpd[31931]: invalid ID '' from 20.30.40.1 for /update.cgi
Jan 12 15:00:00 eros syslog.info root: -- MARK --
Jan 12 16:00:00 eros syslog.info root: -- MARK --
Jan 12 17:00:00 eros syslog.info root: -- MARK --
Jan 12 18:00:00 eros syslog.info root: -- MARK --
Jan 12 19:00:00 eros syslog.info root: -- MARK --
Jan 12 20:00:00 eros syslog.info root: -- MARK --
Jan 12 20:39:20 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan 12 20:39:20 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan 12 21:00:00 eros syslog.info root: -- MARK --
Jan 12 21:23:22 eros daemon.warn httpd[1265]: invalid ID '' from 20.30.40.5 for /vpn/ClientConfig.tgz
Jan 12 21:23:47 eros daemon.warn httpd[1290]: invalid ID '' from 20.30.40.5 for /vpn/ClientConfig.tgz
Jan 12 22:00:00 eros syslog.info root: -- MARK --
Jan 12 23:00:00 eros syslog.info root: -- MARK --
Jan 13 00:00:00 eros syslog.info root: -- MARK --
Jan 13 01:00:00 eros syslog.info root: -- MARK --
Jan 13 02:00:00 eros syslog.info root: -- MARK --
Jan 13 03:00:00 eros syslog.info root: -- MARK --
Jan 13 04:00:00 eros syslog.info root: -- MARK --
Jan 13 05:00:00 eros syslog.info root: -- MARK --
Jan 13 05:20:13 eros authpriv.info dropbear[31859]: Exit (root) from <20.30.40.5:45922>: Error reading: Connection timed out
Jan 13 06:00:00 eros syslog.info root: -- MARK --
Jan 13 07:00:00 eros syslog.info root: -- MARK --
Jan 13 08:00:00 eros syslog.info root: -- MARK --
Jan 13 08:39:19 eros daemon.info dnsmasq-dhcp[966]: DHCPREQUEST(br0) 20.30.40.5 d0:17:c2:3d:7e:61 
Jan 13 08:39:19 eros daemon.info dnsmasq-dhcp[966]: DHCPACK(br0) 20.30.40.5 d0:17:c2:3d:7e:61 erebus
Jan 13 09:00:00 eros syslog.info root: -- MARK --
Jan 13 10:00:00 eros syslog.info root: -- MARK --
Jan 13 11:00:00 eros syslog.info root: -- MARK --
Jan 13 12:00:00 eros syslog.info root: -- MARK --
Jan 13 13:00:00 eros syslog.info root: -- MARK --
Jan 13 14:00:00 eros syslog.info root: -- MARK --
Jan 13 15:00:00 eros syslog.info root: -- MARK --
Jan 13 16:00:00 eros syslog.info root: -- MARK --
Jan 13 17:00:00 eros syslog.info root: -- MARK --
Jan 13 17:45:26 eros authpriv.info dropbear[3952]: Child connection from 20.30.40.5:44340
Jan 13 17:45:34 eros authpriv.notice dropbear[3952]: Password auth succeeded for 'root' from 20.30.40.5:44340
Jan 13 17:46:10 eros authpriv.info dropbear[3952]: Exit (root) from <20.30.40.5:44340>: Disconnect received
Jan 13 17:47:47 eros authpriv.info dropbear[4026]: Child connection from 20.30.40.5:54506
Jan 13 17:47:49 eros authpriv.notice dropbear[4026]: Password auth succeeded for 'root' from 20.30.40.5:54506
Jan 13 17:47:49 eros authpriv.info dropbear[4026]: Exit (root) from <20.30.40.5:54506>: Disconnect received
Jan 13 18:00:00 eros syslog.info root: -- MARK --
Jan 13 18:07:03 eros authpriv.info dropbear[4068]: Child connection from 20.30.40.5:50626
Jan 13 18:07:06 eros authpriv.notice dropbear[4068]: Password auth succeeded for 'root' from 20.30.40.5:50626
Jan 13 19:00:00 eros syslog.info root: -- MARK --
Jan 13 20:00:00 eros syslog.info root: -- MARK --
Jan 13 20:26:57 eros authpriv.info dropbear[4068]: Exit (root) from <20.30.40.5:50626>: Disconnect received
Jan 13 20:31:05 eros daemon.warn httpd[4609]: invalid ID '' from 20.30.40.5 for /wwansignal.cgi
Jan 13 20:31:12 eros daemon.warn httpd[4617]: invalid ID '' from 20.30.40.5 for /wakeup.cgi
