#!/bin/bash
# Сборка «Тишина» для macOS на Linux: Electron (darwin) + игра из android/app/src/main/assets → DMG (ISO9660 + Rock Ridge, macOS монтирует).
# Нужны: unzip, xorriso, python3. Результат: dist/Tishina-macOS-AppleSilicon.dmg и dist/Tishina-macOS-Intel.dmg (в git не коммитятся — внутри музыка).
set -e
cd "$(dirname "$0")/.."; ROOT=$PWD; V=v33.2.1; W=$(mktemp -d)
curl -sL -o $W/SHASUMS256.txt https://github.com/electron/electron/releases/download/$V/SHASUMS256.txt
for a in arm64 x64; do
  z=electron-$V-darwin-$a.zip; curl -sL -o $W/$z https://github.com/electron/electron/releases/download/$V/$z
  (cd $W && grep " \*$z\$" SHASUMS256.txt | sed 's/ \*/  /' | sha256sum -c)
  D=$W/dmg_$a; mkdir -p $D; unzip -q $W/$z -d $W/e_$a; mv $W/e_$a/Electron.app $D/Tishina.app
  R=$D/Tishina.app/Contents/Resources; rm -f $R/default_app.asar $R/electron.icns; cp mac/icon.icns $R/tishina.icns
  mkdir -p $R/app; cp mac/main.js mac/package.json $R/app/; cp -a android/app/src/main/assets $R/app/game
  python3 -c "
import plistlib,sys; p=sys.argv[1]; d=plistlib.load(open(p,'rb'))
d.update(CFBundleName='Тишина',CFBundleDisplayName='Тишина',CFBundleIdentifier='ru.volga.tishina',CFBundleIconFile='tishina.icns',CFBundleShortVersionString='1.0.0',CFBundleVersion='1')
plistlib.dump(d,open(p,'wb'))" $D/Tishina.app/Contents/Info.plist
  find $D -type d -name "*.lproj" ! -name ru.lproj ! -name en.lproj ! -name en_GB.lproj ! -name Base.lproj -prune -exec rm -rf {} +   # лишние языки: DMG < 400 МБ
  ln -s /Applications $D/Applications; cp mac/README_DMG.txt "$D/ЕСЛИ НЕ ОТКРЫВАЕТСЯ.txt"
  n=$([ $a = arm64 ] && echo AppleSilicon || echo Intel)
  xorriso -as mkisofs -quiet -R -iso-level 3 -V TISHINA -o $ROOT/dist/Tishina-macOS-$n.dmg $D
done
rm -rf $W; ls -la dist/*.dmg
