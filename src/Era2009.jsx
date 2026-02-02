import { Tweet2009Era } from "./Tweets.jsx";
import dayjs from "dayjs";
import { DefaultProfileImage } from "./DefaultProfileImage.jsx";
import { splitWhenever } from "ramda";

export const Era2009Profile = ({ account, version }) => {
  return (
    <div className="side">
      <div class="section-2009">
        <div className="section">
          <ul
            class="bio"
            style={{
              margin: 0,
              ...{ fontStyle: version === 2 ? "normal" : "italic" },
            }}
          >
            <li>
              <span class="label">Name</span>{" "}
              <span class="fn">{account[2009].username}</span>
            </li>
            <li>
              <span class="label">Location</span>{" "}
              <span class="adr">{account[2009].location}</span>
            </li>
            <li>
              <span class="label">Bio</span>{" "}
              <span class="adr">{account[2009].bio}</span>
            </li>
            {account[2009].web && (
              <li>
                <span class="label">Web</span>{" "}
                <a class="url">{account[2009].web}</a>
              </li>
            )}
          </ul>

          <div
            className="stats"
            style={{
              display: "flex",
              flexDirection: "row",
              margin: "5px 0 10px",
              color: "rgb(0, 132, 180)",
            }}
          >
            <div
              className="stat-block third"
              style={
                version === 1
                  ? {
                      borderRight: "solid 1px #87bc44",
                    }
                  : {}
              }
            >
              <p
                className="numeric"
                style={
                  version === 2
                    ? {
                        color: "#333",
                      }
                    : {}
                }
              >
                {account[2009].following || "▯"}
              </p>
              <p className="label">following</p>
            </div>
            <div
              className="stat-block third"
              style={
                version === 1
                  ? {
                      borderRight: "solid 1px #87bc44",
                    }
                  : {}
              }
            >
              <p
                className="numeric"
                style={
                  version === 2
                    ? {
                        color: "#333",
                      }
                    : {}
                }
              >
                {account[2009].followers || "▯"}
              </p>
              <p className="label">followers</p>
            </div>
            {version === 1 && (
              <div className="third">
                <p className="numeric">{account[2009].updates || "▯"}</p>
                <p className="label">updates</p>
              </div>
            )}
          </div>
        </div>
        {version === 1 ? (
          <ul className="tabMenu">
            <li
              className="subtitle section"
              style={{
                marginLeft: "-1px",
                textAlign: "left",
                background: "#fff",
                border: "1px solid #bddcad",
                borderInlineWidth: 0,
              }}
            >
              Updates
            </li>
            <li
              className="subtitle section"
              style={{
                marginLeft: "-1px",
                textAlign: "left",
                borderBottom: "1px solid #bddcad",
              }}
            >
              Favorites
            </li>
          </ul>
        ) : (
          <ul className="tabMenu-2">
            <li
              style={{
                padding: "6px 0 6px 14px",
                textAlign: "right",
                borderInlineWidth: 0,
                backgroundColor: "#edffe5",
                fontWeight: 700,
              }}
            >
              <span style={{ float: "left" }}>Updates</span>
              <span
                style={{
                  fontFamily: "Georgia,serif",
                  fontSize: "1.2em",
                  marginRight: "14px",
                }}
              >
                {account[2009].updates || "▯"}
              </span>
            </li>
            <li
              style={{
                padding: "6px 0 6px 14px",
                textAlign: "left",
              }}
            >
              <a>Favorites</a>
            </li>
          </ul>
        )}
        {version === 2 && <hr />}
        <div className="section">
          <div class="subtitle">
            <h2
              className={version === 2 ? "subtitle-2" : "subtitle"}
              style={{
                margin: "13px 0 5px",
                ...{ opacity: version === 2 ? ".7" : 1 },
              }}
            >
              Following
            </h2>
          </div>
          <div>
            {new Array(account[2009].following || 36).fill("").map(() => (
              <DefaultProfileImage />
            ))}
          </div>
          {account[2009].following > 36 && (
            <p style={{ margin: 0 }}>
              <a style={{ fontSize: "10px", margin: 0, marginTop: "-4px" }}>
                View all...
              </a>
            </p>
          )}
        </div>
        {version === 2 && <hr />}
      </div>
    </div>
  );
};
export const Era2009Header = ({ account, firstTweet }) => {
  return (
    <>
      <h2
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: "33.6px",
          fontWeight: "700",
          margin: 0,
          marginTop: 15,
          gap: "20px",
        }}
      >
        <img
          src={account[2009].avatar}
          alt="avatar"
          style={{
            margin: "0 0 6px 0",
            width: "73px",
            height: "73px",
            verticalAlign: "middle",
            border: "1px solid #999",
          }}
        />{" "}
        <span style={{ marginTop: "-10px" }}>{account[2009].username}</span>
      </h2>
      <div className="user-2009-desc" style={{ backgroundColor: "#fff" }}>
        <div className="notch" />
        <p
          style={{
            margin: 0,
            marginTop: "-10px",
            display: "block",
            background: "#fff",
            fontSize: "25.44px",
            lineHeight: "1.2em",
            padding: "7px 0",
            fontWeight: "400",
          }}
        >
          {firstTweet.text}
        </p>
        <p
          class="meta"
          style={{
            margin: 0,
            fontSize: ".98em",
            padding: "2px 0",
            fontWeight: "normal",
          }}
        >
          <a>{dayjs(firstTweet.date, "DD-MM-YYYY").format("MMM D, YYYY")} </a>
          <span> from {firstTweet.source}</span>
        </p>
      </div>
    </>
  );
};
export const Era2009TweetGroup = ({ version, tweets, interpretText }) => {
  return (
    <div style={{ display: "flex", flexDirection: "row" }}>
      <div
        className="twitter-2009-container"
        style={{ marginRight: 0, paddingTop: 15 }}
      >
        <div>
          <table class="tweets-2000s">
            <tbody class="tweets">
              {tweets?.map((tweet, index) => (
                <Tweet2009Era
                  key={index}
                  username={tweet.username}
                  text={interpretText(tweet.text, tweet.date)}
                  date={tweet.date}
                  source={tweet.source}
                  image={tweet.image}
                  inReplyTo={tweet.inReplyTo}
                  version={version}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="side" />
    </div>
  );
};

export const Era2009Tweets = ({
  firstTweet,
  restTweets,
  account,
  interpretText,
  version,
}) => {
  const tweetGroups = splitWhenever((tweet) => !tweet.username, restTweets);
  const [firstTweetGroup, ...otherGroups] = tweetGroups;
  return (
    <div className="twitter-2009-body">
      <div className="twitter-2000s-container">
        <img
          style={{
            display: "flex",
            alignItems: "center",
            paddingTop: 15,
          }}
          src="https://web.archive.org/web/20090218223636im_/http://twitter.com/images/twitter.png?1171576425"
        />
        <div style={{ display: "flex", flexDirection: "row" }}>
          <div className="twitter-2009-container" style={{ marginRight: 0 }}>
            <div className="notch" />
            <div>
              <Era2009Header
                account={account}
                version={version}
                firstTweet={firstTweet}
              />
              <table class="tweets-2000s">
                <tbody class="tweets">
                  {firstTweetGroup.map((tweet, index) => (
                    <Tweet2009Era
                      key={index}
                      username={tweet.username}
                      text={interpretText(tweet.text, tweet.date)}
                      date={tweet.date}
                      source={tweet.source}
                      image={tweet.image}
                      inReplyTo={tweet.inReplyTo}
                      version={version}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Era2009Profile account={account} version={version} />
        </div>
        {otherGroups.map((group, index) => (
          <Era2009TweetGroup
            key={index}
            account={account}
            version={version}
            tweets={group}
            interpretText={interpretText}
          />
        ))}
      </div>
    </div>
  );
};
