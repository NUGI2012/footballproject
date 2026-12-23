var teamData = [
  // Premier League
  ["Arsenal","ARS"],["Aston Villa","AVL"],["Bournemouth","BOU"],["Brentford","BRE"],["Brighton","BHA"],
  ["Chelsea","CHE"],["Coventry City","COV"],["Crystal Palace","CRY"],["Everton","EVE"],["Fulham","FUL"],
  ["Hull City","HUL"],["Ipswich Town","IPS"],["Leeds United","LEE"],["Liverpool","LIV"],["Manchester City","MCI"],
  ["Manchester United","MUN"],["Newcastle United","NEW"],["Nottingham Forest","NFO"],["Sunderland","SUN"],["Tottenham Hotspur","TOT"],
  // La Liga
  ["Alavés","ALA"],["Athletic Bilbao","ATH"],["Atlético Madrid","ATM"],["Barcelona","BAR"],["Celta Vigo","CEL"],
  ["Deportivo","DEP"],["Elche","ELC"],["Espanyol","ESP"],["Getafe","GET"],["Levante","LEV"],
  ["Málaga","MLG"],["Osasuna","OSA"],["Racing Santander","RAC"],["Rayo Vallecano","RAY"],["Real Betis","BET"],
  ["Real Madrid","RMA"],["Real Sociedad","RSO"],["Sevilla","SEV"],["Valencia","VAL"],["Villarreal","VIL"],
  // Serie A
  ["Atalanta","ATA"],["Bologna","BOL"],["Cagliari","CAG"],["Como 1907","COM"],["Fiorentina","FIO"],
  ["Frosinone","FRO"],["Genoa","GEN"],["Inter Milan","INT"],["Juventus","JUV"],["Lazio","LAZ"],
  ["Lecce","LEC"],["AC Milan","MIL"],["Monza","MON"],["Napoli","NAP"],["Parma","PAR"],
  ["Roma","ROM"],["Sassuolo","SAS"],["Torino","TOR"],["Udinese","UDI"],["Venezia","VEN"]
]

var matchData = [
  // Premier League
  ["12 DEC 2026","15:00","Liverpool","Leeds United","Premier League"],
  ["12 DEC 2026","15:00","Ipswich Town","Newcastle United","Premier League"],
  ["12 DEC 2026","15:00","Fulham","Brentford","Premier League"],
  ["12 DEC 2026","17:30","Manchester City","Chelsea","Premier League"],
  ["13 DEC 2026","14:00","Sunderland","Nottingham Forest","Premier League"],
  ["13 DEC 2026","14:00","Brighton","Everton","Premier League"],
  ["13 DEC 2026","14:00","Arsenal","Bournemouth","Premier League"],
  ["13 DEC 2026","16:30","Coventry City","Aston Villa","Premier League"],
  ["13 DEC 2026","19:00","Crystal Palace","Manchester United","Premier League"],
  ["14 DEC 2026","20:00","Hull City","Tottenham Hotspur","Premier League"],
  ["19 DEC 2026","12:30","Brentford","Newcastle United","Premier League"],
  ["19 DEC 2026","15:00","Bournemouth","Coventry City","Premier League"],
  ["19 DEC 2026","15:00","Leeds United","Fulham","Premier League"],
  ["19 DEC 2026","15:00","Manchester City","Hull City","Premier League"],
  ["19 DEC 2026","15:00","Nottingham Forest","Everton","Premier League"],
  ["19 DEC 2026","17:30","Liverpool","Tottenham Hotspur","Premier League"],
  ["20 DEC 2026","14:00","Brighton","Ipswich Town","Premier League"],
  ["20 DEC 2026","14:00","Sunderland","Crystal Palace","Premier League"],
  ["20 DEC 2026","16:30","Arsenal","Manchester United","Premier League"],
  ["21 DEC 2026","20:00","Chelsea","Aston Villa","Premier League"],
  // La Liga
  ["09 DEC 2026","TBC","Rayo Vallecano","Athletic Bilbao","La Liga"],
  ["11 DEC 2026","20:00","Elche","Sevilla","La Liga"],
  ["12 DEC 2026","13:00","Levante","Alavés","La Liga"],
  ["12 DEC 2026","15:15","Villarreal","Rayo Vallecano","La Liga"],
  ["12 DEC 2026","17:30","Málaga","Barcelona","La Liga"],
  ["12 DEC 2026","20:00","Real Betis","Racing Santander","La Liga"],
  ["13 DEC 2026","13:00","Atlético Madrid","Valencia","La Liga"],
  ["13 DEC 2026","15:15","Deportivo","Athletic Bilbao","La Liga"],
  ["13 DEC 2026","17:30","Real Sociedad","Getafe","La Liga"],
  ["13 DEC 2026","20:00","Real Madrid","Osasuna","La Liga"],
  ["14 DEC 2026","20:00","Espanyol","Celta Vigo","La Liga"],
  ["19 DEC 2026","13:00","Sevilla","Racing Santander","La Liga"],
  ["19 DEC 2026","15:15","Valencia","Espanyol","La Liga"],
  ["19 DEC 2026","17:30","Osasuna","Villarreal","La Liga"],
  ["19 DEC 2026","20:00","Barcelona","Real Sociedad","La Liga"],
  ["20 DEC 2026","13:00","Rayo Vallecano","Málaga","La Liga"],
  ["20 DEC 2026","15:15","Celta Vigo","Atlético Madrid","La Liga"],
  ["20 DEC 2026","17:30","Getafe","Levante","La Liga"],
  ["20 DEC 2026","17:30","Alavés","Elche","La Liga"],
  ["20 DEC 2026","20:00","Deportivo","Real Madrid","La Liga"],
  ["21 DEC 2026","20:00","Athletic Bilbao","Real Betis","La Liga"],
  // Serie A
  ["11 DEC 2026","19:45","Udinese","Frosinone","Serie A"],
  ["12 DEC 2026","14:00","Cagliari","Venezia","Serie A"],
  ["12 DEC 2026","17:00","Lecce","Sassuolo","Serie A"],
  ["12 DEC 2026","19:45","Como 1907","Bologna","Serie A"],
  ["13 DEC 2026","11:30","Lazio","Roma","Serie A"],
  ["13 DEC 2026","14:00","Inter Milan","Torino","Serie A"],
  ["13 DEC 2026","17:00","Parma","Fiorentina","Serie A"],
  ["13 DEC 2026","19:45","Napoli","AC Milan","Serie A"],
  ["14 DEC 2026","17:30","Atalanta","Genoa","Serie A"],
  ["14 DEC 2026","19:45","Juventus","Monza","Serie A"],
  ["18 DEC 2026","17:30","Frosinone","Lazio","Serie A"],
  ["18 DEC 2026","19:45","Lecce","Inter Milan","Serie A"],
  ["19 DEC 2026","14:00","Sassuolo","Parma","Serie A"],
  ["19 DEC 2026","17:00","AC Milan","Como 1907","Serie A"],
  ["19 DEC 2026","19:45","Roma","Juventus","Serie A"]
]

var leagueTables = {
  "Premier League": [
    ["Arsenal", 36], ["Manchester City", 34], ["Liverpool", 33], ["Aston Villa", 30],
    ["Chelsea", 28], ["Newcastle United", 27], ["Tottenham Hotspur", 26], ["Manchester United", 25],
    ["Brighton", 24], ["West Ham", 23], ["Fulham", 22], ["Brentford", 21],
    ["Crystal Palace", 20], ["Everton", 19], ["Nottingham Forest", 18], ["Bournemouth", 17],
    ["Leeds United", 16], ["Sunderland", 15], ["Coventry City", 14], ["Hull City", 13]
  ],
  "La Liga": [
    ["Real Madrid", 38], ["Barcelona", 36], ["Atlético Madrid", 32], ["Villarreal", 29],
    ["Real Betis", 27], ["Athletic Bilbao", 26], ["Real Sociedad", 24], ["Sevilla", 22],
    ["Valencia", 21], ["Celta Vigo", 20], ["Osasuna", 19], ["Getafe", 18],
    ["Espanyol", 17], ["Rayo Vallecano", 16], ["Alavés", 15], ["Elche", 14],
    ["Levante", 13], ["Deportivo", 12], ["Málaga", 11], ["Racing Santander", 10]
  ],
  "Serie A": [
    ["Inter Milan", 37], ["Juventus", 34], ["AC Milan", 32], ["Napoli", 30],
    ["Atalanta", 28], ["Roma", 26], ["Lazio", 25], ["Fiorentina", 24],
    ["Bologna", 23], ["Torino", 21], ["Como 1907", 20], ["Udinese", 19],
    ["Genoa", 18], ["Parma", 17], ["Sassuolo", 16], ["Cagliari", 15],
    ["Lecce", 14], ["Venezia", 13], ["Monza", 12], ["Frosinone", 11]
  ]
};

// Add the league name and badge color to every team.
var teams = [];
var colors = ["#a8c9df", "#e5b2b2", "#d6c4a5", "#b9c7b5", "#c8b8df"];

for (var i = 0; i < teamData.length; i++) {
  var league = "Serie A";

  if (i < 20) {
    league = "Premier League";
  } else if (i < 40) {
    league = "La Liga";
  }

  teams.push({
    name: teamData[i][0],
    short: teamData[i][1],
    league: league,
    color: colors[i % colors.length]
  });
}

// Turn the match list into objects that are easier to use.
var matches = [];

for (var i = 0; i < matchData.length; i++) {
  matches.push({
    date: matchData[i][0],
    time: matchData[i][1],
    home: matchData[i][2],
    away: matchData[i][3],
    league: matchData[i][4]
  });
}

var chosenTeamLeague = "All";
var chosenMatchLeague = "All";
var favoriteTeams = [];

// Display teams on the Teams page.
function showTeams() {
  var teamGrid = document.getElementById("teamGrid");

  if (teamGrid == null) {
    return;
  }

  var search = document.getElementById("searchInput").value.toLowerCase();
  var html = "";
  var count = 0;

  for (var i = 0; i < teams.length; i++) {
    var team = teams[i];
    var sameLeague = chosenTeamLeague == "All" || team.league == chosenTeamLeague;
    var nameMatches = team.name.toLowerCase().includes(search);

    if (sameLeague && nameMatches) {
      var heart = "♡";

      if (favoriteTeams.includes(team.short)) {
        heart = "♥";
      }

      html += '<div class="team-card">';
      html += '<div class="team-top">';
      html += '<div class="crest" style="background-color: ' + team.color + '">' + team.short + '</div>';
      html += '<button class="favorite" data-team="' + team.short + '">' + heart + '</button>';
      html += '</div>';
      html += '<h3>' + team.name + '</h3>';
      html += '<p>' + team.league + '</p>';
      html += '</div>';

      count++;
    }
  }

  teamGrid.innerHTML = html;
  document.getElementById("emptyMessage").hidden = count > 0;
}

// Filter buttons on the Teams page.
var teamFilters = document.querySelectorAll("#teams .filter");

for (var i = 0; i < teamFilters.length; i++) {
  teamFilters[i].addEventListener("click", function () {
    chosenTeamLeague = this.getAttribute("data-league");

    for (var j = 0; j < teamFilters.length; j++) {
      teamFilters[j].classList.remove("active");
    }

    this.classList.add("active");
    showTeams();
  });
}

var searchBox = document.getElementById("searchInput");

if (searchBox != null) {
  searchBox.addEventListener("input", showTeams);
}

// Add or remove a team from favorites.
var teamGrid = document.getElementById("teamGrid");

if (teamGrid != null) {
  teamGrid.addEventListener("click", function (event) {
    if (event.target.classList.contains("favorite")) {
      var teamCode = event.target.getAttribute("data-team");
      var place = favoriteTeams.indexOf(teamCode);

      if (place == -1) {
        favoriteTeams.push(teamCode);
      } else {
        favoriteTeams.splice(place, 1);
      }

      showTeams();
    }
  });
}

showTeams();

// Show the table for the selected league.
function showStandings() {
  var tableBody = document.getElementById("tableBody");

  if (tableBody == null) {
    return;
  }

  var leagueName = document.getElementById("leagueSelect").value;
  var leagueTeams = leagueTables[leagueName];
  var html = "";

  for (var i = 0; i < leagueTeams.length; i++) {
    html += "<tr>";
    html += "<td>" + (i + 1) + "</td>";
    html += "<td>" + leagueTeams[i][0] + "</td>";
    html += "<td>15</td>";
    html += "<td>10</td>";
    html += "<td>3</td>";
    html += "<td>2</td>";
    html += "<td>" + leagueTeams[i][1] + "</td>";
    html += "</tr>";
  }

  tableBody.innerHTML = html;
}

var leagueSelect = document.getElementById("leagueSelect");

if (leagueSelect != null) {
  leagueSelect.addEventListener("change", showStandings);
}

showStandings();

// Find a short club name for the match cards.
function getShortName(clubName) {
  for (var i = 0; i < teams.length; i++) {
    if (teams[i].name == clubName) {
      return teams[i].short;
    }
  }

  return "FC";
}

// Display the matches for the chosen league.
function showMatches() {
  var matchGrid = document.getElementById("matchGrid");

  if (matchGrid == null) {
    return;
  }

  var html = "";

  for (var i = 0; i < matches.length; i++) {
    var match = matches[i];

    if (chosenMatchLeague == "All" || match.league == chosenMatchLeague) {
      html += '<div class="match-card">';
      html += '<div class="match-date">';
      html += '<span>' + match.date + ' · ' + match.time + ' GMT</span>';
      html += '<span>' + match.league + '</span>';
      html += '</div>';
      html += '<div class="match-teams">';
      html += '<div class="match-team"><span class="match-crest">' + getShortName(match.home) + '</span><b>' + match.home + '</b></div>';
      html += '<span class="vs">VS</span>';
      html += '<div class="match-team"><span class="match-crest">' + getShortName(match.away) + '</span><b>' + match.away + '</b></div>';
      html += '</div>';
      html += '<div class="match-bottom">KICK-OFF · ' + match.time + '</div>';
      html += '</div>';
    }
  }

  matchGrid.innerHTML = html;
}

// Filter buttons on the Fixtures page.
var matchFilters = document.querySelectorAll("#fixtureFilters .filter");

for (var i = 0; i < matchFilters.length; i++) {
  matchFilters[i].addEventListener("click", function () {
    chosenMatchLeague = this.getAttribute("data-league");

    for (var j = 0; j < matchFilters.length; j++) {
      matchFilters[j].classList.remove("active");
    }

    this.classList.add("active");
    showMatches();
  });
}

showMatches();

// Remember the selected color theme.
var themeButton = document.getElementById("themeBtn");

if (localStorage.getItem("footballTheme") == "dark") {
  document.body.classList.add("dark");
}

if (themeButton != null) {
  themeButton.textContent = document.body.classList.contains("dark") ? "☀" : "☾";

  themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("footballTheme", "dark");
      themeButton.textContent = "☀";
    } else {
      localStorage.setItem("footballTheme", "light");
      themeButton.textContent = "☾";
    }
  });
}

// Open the navigation menu on phones.
var menuButton = document.getElementById("menuBtn");
var navigation = document.getElementById("nav");

if (menuButton != null) {
  menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");
  });
}
