import SwiftUI

/// Instagram reel card. Nothing is downloaded or re-hosted - tapping the
/// poster or the explicit watch row opens the reel URL, which iOS routes
/// to the Instagram app when installed (universal link) or Safari
/// otherwise. Mirrors web `FeedEmbedCard.tsx`.
///
/// Only the poster and the watch row are tap targets. The card used to be
/// one full-card button, so any stray tap on the card - including one
/// aimed at the engagement bar of the card above it - fired the external
/// link and left the app (real-device report, 29/11). The eyebrow and the
/// caption are inert text now.
struct FeedEmbedCard: View {
    let embed: FeedEmbed
    let publishedAt: Date?

    @Environment(\.openURL) private var openURL

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            FeedEyebrow {
                EyebrowText.time(publishedAt)
                if let author = embed.authorName?.nonEmpty {
                    EyebrowText.dot
                    EyebrowText.label("@\(author)")
                }
                Spacer(minLength: 8)
                EyebrowText.accent("▶ Reel · Instagram")
            }

            if let thumbnail = embed.thumbnailURL {
                Button {
                    openURL(embed.url)
                } label: {
                    FeedThumbnail(
                        url: thumbnail,
                        aspect: 4.0 / 3.0,
                        overlay: AnyView(playOverlay)
                    )
                }
                .buttonStyle(.plain)
            }

            Text(embed.caption?.nonEmpty ?? String(localized: "Video pickleball trên Instagram"))
                .font(TLFont.serif(22))
                .foregroundStyle(TLColor.fg)
                .lineLimit(3)
                .multilineTextAlignment(.leading)

            Button {
                openURL(embed.url)
            } label: {
                HStack(spacing: 6) {
                    Image(systemName: "play.circle.fill")
                    Text("Xem trên Instagram")
                }
                .font(TLFont.sans(13, .medium))
                .foregroundStyle(TLColor.accentText)
                .frame(minHeight: 32)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
        }
        .feedCard()
    }

    /// Big centered play glyph over the poster frame - the visual cue that
    /// this card is a video, since playback happens on Instagram.
    private var playOverlay: some View {
        Image(systemName: "play.circle.fill")
            .font(.system(size: 44))
            .symbolRenderingMode(.palette)
            .foregroundStyle(.white, .black.opacity(0.45))
            .shadow(radius: 6)
    }
}
