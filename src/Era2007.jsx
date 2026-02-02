import { Tweet2007Era } from "./Tweets.jsx";
import dayjs from "dayjs";
import { DefaultProfileImage } from "./DefaultProfileImage.jsx";
import { splitWhenever } from "ramda";

export const Era2007Profile = ({ account }) => {
  return (
    <div id="side">
      {/* TODO: needs more styling, see
       https://web.archive.org/web/20070218223636/http://twitter.com/stevej */}
      <div class="msg">
        About{" "}
        <strong style={{ fontSize: "16.8px" }}>{account[2007].username}</strong>
      </div>
      <ul class="list-2007">
        <li>Name: {account[2007].name}</li>
        <li>
          Bio: <olb>{account[2007].bio}</olb>
        </li>
        <li>Location: {account[2007].location}</li>
        {account[2007].web && (
          <li>
            Web: <a>{account[2007].web}</a>
          </li>
        )}
      </ul>
      <ul className="list-2007">
        <li>
          <a>{account[2007].favorites || "▯"} Favorites</a>
        </li>
        <li>{account[2007].friends || "▯"} Friends</li>
        <li>{account[2007].followers || "▯"} Followers</li>
        <li>{account[2007].updates || "▯"} Updates</li>
      </ul>
      <div>
        {account[2007].friends !== "0" &&
          new Array(account[2007].friends || 200)
            .fill("")
            .map(() => <DefaultProfileImage />)}
      </div>
    </div>
  );
};

export const Era2007Header = ({ account, firstTweet }) => {
  return (
    <>
      <h2
        style={{
          fontSize: "3em",
          fontWeight: "normal",
          margin: 0,
          marginTop: 15,
        }}
      >
        <img
          src={account[2007].avatar}
          alt="avatar"
          style={{
            margin: "0 0 6px 0",
            width: "54px",
            height: "54px",
            verticalAlign: "middle",
            border: "1px solid #999",
          }}
        />{" "}
        {account[2007].username}
      </h2>
      <div className="user-2007-desc" style={{ backgroundColor: "#fff" }}>
        <div className="notch" />
        <p
          className="user-desc-text"
          style={{
            margin: 0,
            marginTop: "-10px",
            display: "block",
            background: "#fff",
            fontSize: "2.12em",
            lineHeight: "1.2em",
            padding: "7px",
            fontWeight: "bold",
          }}
        >
          {firstTweet.text}
        </p>
        <p
          class="meta"
          style={{
            margin: 0,
            fontSize: ".98em",
            textAlign: "right",
            padding: "2px 7px",
            fontWeight: "normal",
          }}
        >
          <a>
            {dayjs(firstTweet.date, "DD-MM-YYYY").format("MMM D, YYYY")} from{" "}
            {firstTweet.source}
          </a>
        </p>
      </div>
    </>
  );
};

export const Era2007TweetGroup = ({ tweets, interpretText }) => {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexDirection: "row",
        alignItems: "flex-start",
        marginTop: "20px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <table class="tweets-2000s">
          <tbody>
            {tweets?.map((tweet, index) => (
              <Tweet2007Era
                key={index}
                username={tweet.username}
                text={interpretText(tweet.text, tweet.date)}
                date={tweet.date}
                source={tweet.source}
                inReplyTo={tweet.inReplyTo}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ width: "245px" }} />
      <div />
    </div>
  );
};

export const Era2007 = ({ firstTweet, restTweets, account, interpretText }) => {
  const tweetGroups = splitWhenever((tweet) => !tweet.username, restTweets);
  const [firstTweetGroup, ...otherGroups] = tweetGroups;
  return (
    <div className="twitter-2007-body">
      <div className="twitter-2000s-container">
        <img
          style={{
            display: "flex",
            alignItems: "flex-start",
            paddingTop: 15,
          }}
          src="https://web.archive.org/web/20070218223636im_/http://twitter.com/images/twitter.png?1171576425"
        />
        <div>
          <div
            style={{
              display: "flex",
              gap: "20px",
              flexDirection: "row",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <Era2007Header account={account} firstTweet={firstTweet} />
              <div>
                <ul class="tabMenu" style={{ textAlign: "right" }}>
                  <li>
                    <a
                      style={{
                        color: "blue",
                        textDecoration: "underline",
                        border: "none",
                        backgroundColor: "#eee",
                      }}
                    >
                      With Friends (24h)
                    </a>
                  </li>
                  <li class="active" style={{ marginLeft: 4 }}>
                    <a style={{ border: "none" }}>Previous</a>
                  </li>
                </ul>
                <table class="tweets-2000s">
                  <tbody>
                    {firstTweetGroup.map((tweet, index) => (
                      <Tweet2007Era
                        key={index}
                        username={tweet.username}
                        text={interpretText(tweet.text, tweet.date)}
                        date={tweet.date}
                        source={tweet.source}
                        inReplyTo={tweet.inReplyTo}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <Era2007Profile account={account} />
          </div>
          {otherGroups.map((group, index) => (
            <Era2007TweetGroup
              key={index}
              tweets={group}
              interpretText={interpretText}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
