import { Tweet2008Era } from "./Tweets.jsx";
import dayjs from "dayjs";
import { DefaultProfileImage } from "./DefaultProfileImage.jsx";
import { splitWhenever } from "ramda";

export const Era2008Profile = ({ account }) => {
  return (
    <div>
      <div
        class="section-2008"
        style={{
          backgroundColor: "#e0ff92",
          border: "1px solid #87bc44",
          marginTop: "25px",
          padding: "12px",
          width: "162px",
        }}
      >
        <div className="section">
          <div className="section-header-2008">
            <h1>About</h1>
          </div>

          <ul class="bio">
            <li>
              <span class="label">Name</span>{" "}
              <span class="fn">{account[2008].username}</span>
            </li>
            <li>
              <span class="label">Location</span>{" "}
              <span class="adr">{account[2008].location}</span>
            </li>
            <li>
              <span class="label">Bio</span>{" "}
              <span class="adr">{account[2008].bio}</span>
            </li>
            {account[2008].web && (
              <li>
                <span class="label">Web</span>{" "}
                <a class="url">{account[2008].web}</a>
              </li>
            )}
          </ul>
        </div>

        <div className="section">
          <div className="section-header-2008">
            <h1>Stats</h1>
          </div>
          <ul className="stats">
            <li>
              <a className="label">Following</a>
              <span className="numeric">{account[2008].following || "▯"}</span>
            </li>
            <li>
              <span className="label">Followers</span>
              <span className="numeric">{account[2008].followers || "▯"}</span>
            </li>
            <li>
              <a className="label">Favorites</a>
              <span className="numeric">{account[2008].favorites || "▯"}</span>
            </li>
            <li>
              <a className="label">Updates</a>
              <span className="numeric">{account[2008].updates || "▯"}</span>
            </li>
          </ul>
        </div>

        <div className="section">
          <div class="section-header-2008">
            <h1>Following</h1>
          </div>
          <div>
            {new Array(account[2008].following || 200).fill("").map(() => (
              <DefaultProfileImage />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Era2008Header = ({ account, firstTweet }) => {
  return (
    <>
      <h2
        style={{
          display: "flex",
          alignItems: "flex-start",
          fontSize: "33.6px",
          fontWeight: "700",
          margin: 0,
          marginTop: 15,
          gap: "20px",
        }}
      >
        <img
          src={account[2008].avatar}
          alt="avatar"
          style={{
            margin: "0 0 6px 0",
            width: "73px",
            height: "73px",
            verticalAlign: "middle",
            border: "1px solid #999",
          }}
        />{" "}
        <span style={{ marginTop: "-10px" }}>{account[2008].username}</span>
      </h2>
      <div className="user-2008-desc" style={{ backgroundColor: "#fff" }}>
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
      <ul class="tabMenu" style={{ marginTop: "20px" }}>
        <li>
          <a id="active-tab">With Others</a>
        </li>
        <li>
          <a>Previous</a>
        </li>
      </ul>
    </>
  );
};

export const Era2008TweetGroup = ({ tweets, interpretText }) => {
  return (
    <div style={{ display: "flex", gap: 20, flexDirection: "row" }}>
      <div
        className="twitter-2008-container"
        style={{ marginRight: 0, paddingTop: 15 }}
      >
        <div>
          <table class="tweets-2000s">
            <tbody class="tweets-2008">
              {tweets?.map((tweet, index) => (
                <Tweet2008Era
                  key={index}
                  username={tweet.username}
                  text={interpretText(tweet.text, tweet.date)}
                  date={tweet.date}
                  source={tweet.source}
                  image={tweet.image}
                  inReplyTo={tweet.inReplyTo}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div style={{ width: "375px" }} />
    </div>
  );
};

export const Era2008 = ({ firstTweet, restTweets, account, interpretText }) => {
  const tweetGroups = splitWhenever((tweet) => !tweet.username, restTweets);
  const [firstTweetGroup, ...otherGroups] = tweetGroups;
  return (
    <div className="twitter-2008-body">
      <div className="twitter-2000s-container">
        <img
          style={{
            display: "flex",
            alignItems: "center",
            paddingTop: 15,
          }}
          src="https://web.archive.org/web/20080218223636im_/http://twitter.com/images/twitter.png?1171576425"
        />
        <div style={{ display: "flex", gap: "20px", flexDirection: "row" }}>
          <div className="twitter-2008-container">
            <div className="notch" />
            <div>
              <Era2008Header account={account} firstTweet={firstTweet} />
              <table class="tweets-2000s">
                <tbody class="tweets-2008">
                  {firstTweetGroup.map((tweet, index) => (
                    <Tweet2008Era
                      key={index}
                      username={tweet.username}
                      text={interpretText(tweet.text, tweet.date)}
                      date={tweet.date}
                      source={tweet.source}
                      image={tweet.image}
                      inReplyTo={tweet.inReplyTo}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Era2008Profile account={account} />
        </div>
        {otherGroups.map((group, index) => (
          <Era2008TweetGroup
            key={index}
            tweets={group}
            interpretText={interpretText}
          />
        ))}
      </div>
    </div>
  );
};
