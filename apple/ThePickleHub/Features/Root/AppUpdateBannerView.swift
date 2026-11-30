import SwiftUI

/// Slim, non-blocking banner pinned at the root when the App Store sells a
/// newer version than the running build. Visible on every tab; dismissing
/// hides it for that version only (see AppUpdateStore).
struct AppUpdateBannerView: View {
    let store: AppUpdateStore
    @Environment(\.openURL) private var openURL

    var body: some View {
        HStack(spacing: TLSpacing.md) {
            Text("Đã có bản mới của ThePickleHub")
                .font(TLFont.sans(13, .medium))
                .foregroundStyle(TLColor.fg)
                .lineLimit(2)
            Spacer(minLength: 0)
            Button("Cập nhật") {
                openURL(store.storeURL)
            }
            .font(TLFont.sans(13, .semibold))
            .foregroundStyle(TLColor.accentText)
            Button {
                store.dismiss()
            } label: {
                Image(systemName: "xmark")
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundStyle(TLColor.fg3)
                    .padding(6)
                    .contentShape(Rectangle())
            }
            .accessibilityLabel("Để sau")
        }
        .padding(.horizontal, TLSpacing.lg)
        .padding(.vertical, TLSpacing.sm)
        .background(TLColor.bgElev)
        .overlay(alignment: .bottom) {
            Rectangle().fill(TLColor.border).frame(height: 1)
        }
    }
}
