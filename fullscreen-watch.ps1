Add-Type -AssemblyName System.Windows.Forms
Add-Type @"
using System;
using System.Text;
using System.Runtime.InteropServices;
public class FSW {
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int Left, Top, Right, Bottom; }
  [DllImport("shell32.dll")] public static extern int SHQueryUserNotificationState(out int s);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool IsZoomed(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
  [DllImport("dwmapi.dll")] public static extern int DwmGetWindowAttribute(IntPtr h, int attr, out int val, int size);
  [DllImport("user32.dll")] public static extern int GetWindowLong(IntPtr h, int i);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetClassName(IntPtr h, StringBuilder s, int n);
}
"@

function Test-Fullscreen {
  $state = 0
  [void][FSW]::SHQueryUserNotificationState([ref]$state)
  if ($state -eq 3 -or $state -eq 4) { return $true }   # D3D 全螢幕 / 簡報模式

  $h = [FSW]::GetForegroundWindow()
  if ($h -eq [IntPtr]::Zero) { return $false }
  $sb = New-Object System.Text.StringBuilder 256
  [void][FSW]::GetClassName($h, $sb, 256)
  if (@('Progman','WorkerW','Shell_TrayWnd','Shell_SecondaryTrayWnd') -contains $sb.ToString()) { return $false }
  # 殼層視窗（工作列、開始功能表、搜尋、通知區等）一律不算全螢幕
  $procId = 0; [void][FSW]::GetWindowThreadProcessId($h, [ref]$procId)
  $pn = (Get-Process -Id $procId -ErrorAction SilentlyContinue).ProcessName
  if (@('explorer','ShellExperienceHost','StartMenuExperienceHost','SearchHost','SearchApp','TextInputHost','electron') -contains $pn) { return $false }
  # 沒有真正顯示在畫面上的視窗不算：已最小化（最大化後再最小化的視窗 IsZoomed 仍為真）、
  # 隱藏、或被「cloak」（在其他虛擬桌面、UWP 暫停中）
  if ([FSW]::IsIconic($h) -or -not [FSW]::IsWindowVisible($h)) { return $false }
  $cloaked = 0; [void][FSW]::DwmGetWindowAttribute($h, 14, [ref]$cloaked, 4)
  if ($cloaked -ne 0) { return $false }
  # 最大化視窗或鋪滿工作區的視窗 → 視為「全視窗」，貓縮下去
  if ([FSW]::IsZoomed($h)) { return $true }
  $r = New-Object FSW+RECT
  [void][FSW]::GetWindowRect($h, [ref]$r)
  $b = [System.Windows.Forms.Screen]::FromHandle($h).WorkingArea
  return ($r.Left -le $b.Left -and $r.Top -le $b.Top -and $r.Right -ge ($b.Left + $b.Width) -and $r.Bottom -ge ($b.Top + $b.Height))
}

$prev = $null; $cand = $null; $cnt = 0
while ($true) {
  $now = if (Test-Fullscreen) { '1' } else { '0' }
  if ($now -eq $cand) { $cnt++ } else { $cand = $now; $cnt = 1 }
  if ($cnt -ge 3 -and $cand -ne $prev) { [Console]::Out.WriteLine($cand); [Console]::Out.Flush(); $prev = $cand }
  Start-Sleep -Milliseconds 400
}
